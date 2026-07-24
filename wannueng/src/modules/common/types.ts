export type AppPage = 'home' | 'name' | 'thai-id'

export type NameField = 'nickname' | 'firstname' | 'lastname'

export type NameOptions = Record<NameField, boolean>

export type NameResult = Record<NameField, string>
