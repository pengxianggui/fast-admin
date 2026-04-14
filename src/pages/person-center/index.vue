<script setup lang="ts">
import type { UserProfile } from "@@/apis/users/type"
import type { FormInstance, FormRules } from "element-plus"
import { changePasswordApi, getCurrentUserApi, updateProfileApi } from "@@/apis/users"

const { t } = useI18n()

const activeTab = ref("basicInfo")
const isEditing = ref(false)
const pageLoading = ref(false)

const profile = ref<UserProfile>({
  id: 0,
  username: "",
  phone: "",
  email: "",
  realName: "",
  nickName: "",
  roles: [],
  auths: [],
  createName: "",
  createTime: "",
  updateName: "",
  updateTime: ""
})

function loadProfile() {
  pageLoading.value = true
  getCurrentUserApi().then((res) => {
    profile.value = res.data
  }).catch(() => {
    ElMessage.error(t("personCenter.loadFailed"))
  }).finally(() => {
    pageLoading.value = false
  })
}

onMounted(() => {
  loadProfile()
})

const profileFormRef = useTemplateRef<FormInstance>("profileFormRef")
const profileForm = reactive({
  phone: "",
  email: "",
  realName: "",
  nickName: ""
})
const profileLoading = ref(false)

function startEdit() {
  profileForm.phone = profile.value.phone
  profileForm.email = profile.value.email
  profileForm.realName = profile.value.realName
  profileForm.nickName = profile.value.nickName
  isEditing.value = true
}

function cancelEdit() {
  isEditing.value = false
  profileFormRef.value?.clearValidate()
}

async function handleUpdateProfile() {
  const valid = await profileFormRef.value?.validate().catch(() => false)
  if (!valid) return
  profileLoading.value = true
  try {
    await updateProfileApi(profile.value.id, {
      phone: profileForm.phone,
      email: profileForm.email,
      realName: profileForm.realName,
      nickName: profileForm.nickName
    })
    loadProfile()
    ElMessage.success(t("common.updateSuccess"))
    isEditing.value = false
  } finally {
    profileLoading.value = false
  }
}

const passwordFormRef = useTemplateRef<FormInstance>("passwordFormRef")
const passwordForm = reactive({
  oldPassword: "",
  newPassword: "",
  confirmPassword: ""
})
const passwordLoading = ref(false)

const passwordFormRules = computed<FormRules>(() => ({
  oldPassword: [
    { required: true, message: t("personCenter.passwordRequired"), trigger: "blur" },
    { min: 6, message: t("personCenter.passwordMinLength"), trigger: "blur" }
  ],
  newPassword: [
    { required: true, message: t("personCenter.passwordRequired"), trigger: "blur" },
    { min: 6, message: t("personCenter.passwordMinLength"), trigger: "blur" }
  ],
  confirmPassword: [
    { required: true, message: t("personCenter.passwordRequired"), trigger: "blur" },
    {
      validator: (_rule, value, callback) => {
        if (value !== passwordForm.newPassword) {
          callback(new Error(t("personCenter.passwordMismatch")))
        } else {
          callback()
        }
      },
      trigger: "blur"
    }
  ]
}))

async function handleChangePassword() {
  const valid = await passwordFormRef.value?.validate().catch(() => false)
  if (!valid) return
  passwordLoading.value = true
  try {
    await changePasswordApi(profile.value.id, {
      oldPassword: passwordForm.oldPassword,
      newPassword: passwordForm.newPassword
    })
    ElMessage.success(t("common.updateSuccess"))
    passwordFormRef.value?.resetFields()
  } finally {
    passwordLoading.value = false
  }
}
</script>

<template>
  <div v-loading="pageLoading" class="app-container">
    <el-tabs v-model="activeTab">
      <el-tab-pane :label="t('personCenter.basicInfo')" name="basicInfo">
        <template v-if="!isEditing">
          <el-descriptions :column="2" border>
            <el-descriptions-item :label="t('personCenter.username')">
              {{ profile.username }}
            </el-descriptions-item>
            <el-descriptions-item :label="t('personCenter.phone')">
              {{ profile.phone || "-" }}
            </el-descriptions-item>
            <el-descriptions-item :label="t('personCenter.email')">
              {{ profile.email || "-" }}
            </el-descriptions-item>
            <el-descriptions-item :label="t('personCenter.realName')">
              {{ profile.realName || "-" }}
            </el-descriptions-item>
            <el-descriptions-item :label="t('personCenter.nickName')">
              {{ profile.nickName || "-" }}
            </el-descriptions-item>
            <el-descriptions-item :label="t('personCenter.roles')">
              <el-tag v-for="role in profile.roles" :key="role" effect="plain" class="role-tag">
                {{ role }}
              </el-tag>
            </el-descriptions-item>
          </el-descriptions>
          <div class="edit-action">
            <el-button type="primary" @click="startEdit">
              {{ t('personCenter.editBasicInfo') }}
            </el-button>
          </div>
        </template>

        <template v-else>
          <el-form
            ref="profileFormRef"
            :model="profileForm"
            label-width="100px"
            style="max-width: 560px"
          >
            <el-form-item :label="t('personCenter.username')">
              <el-input :model-value="profile.username" disabled />
            </el-form-item>
            <el-form-item :label="t('personCenter.phone')" prop="phone">
              <el-input v-model="profileForm.phone" />
            </el-form-item>
            <el-form-item :label="t('personCenter.email')" prop="email">
              <el-input v-model="profileForm.email" />
            </el-form-item>
            <el-form-item :label="t('personCenter.realName')" prop="realName">
              <el-input v-model="profileForm.realName" />
            </el-form-item>
            <el-form-item :label="t('personCenter.nickName')" prop="nickName">
              <el-input v-model="profileForm.nickName" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" :loading="profileLoading" @click="handleUpdateProfile">
                {{ t('personCenter.submit') }}
              </el-button>
              <el-button @click="cancelEdit">
                {{ t('personCenter.cancel') }}
              </el-button>
            </el-form-item>
          </el-form>
        </template>
      </el-tab-pane>

      <el-tab-pane :label="t('personCenter.changePassword')" name="changePassword">
        <el-form
          ref="passwordFormRef"
          :model="passwordForm"
          :rules="passwordFormRules"
          label-width="120px"
          style="max-width: 460px"
        >
          <el-form-item :label="t('personCenter.oldPassword')" prop="oldPassword">
            <el-input
              v-model="passwordForm.oldPassword"
              type="password"
              show-password
              :placeholder="t('personCenter.oldPasswordPlaceholder')"
            />
          </el-form-item>
          <el-form-item :label="t('personCenter.newPassword')" prop="newPassword">
            <el-input
              v-model="passwordForm.newPassword"
              type="password"
              show-password
              :placeholder="t('personCenter.newPasswordPlaceholder')"
            />
          </el-form-item>
          <el-form-item :label="t('personCenter.confirmPassword')" prop="confirmPassword">
            <el-input
              v-model="passwordForm.confirmPassword"
              type="password"
              show-password
              :placeholder="t('personCenter.confirmPasswordPlaceholder')"
            />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" :loading="passwordLoading" @click="handleChangePassword">
              {{ t('personCenter.submit') }}
            </el-button>
          </el-form-item>
        </el-form>
      </el-tab-pane>

      <el-tab-pane :label="t('personCenter.operationLog')" name="operationLog">
        <el-empty :description="t('personCenter.operationLogDesc')" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<style scoped lang="scss">
.role-tag {
  margin-right: 8px;
}

.edit-action {
  margin-top: 16px;
}
</style>
