/** 租户 */
export interface TenantResp {
  id: string
  name: string
  code: string
  domain: string
  expireTime: string
  description: number
  status: string
  createUser: string
  createTime: string
  updateUser: string
  updateTime: string
  createUserString: string
  updateUserString: string
  adminUsername: string
}
export interface TenantQuery {
  description?: string
  status?: string
  sort: Array<string>
}
export interface TenantPageQuery extends TenantQuery, PageQuery {}
