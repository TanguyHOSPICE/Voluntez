import { EnumRole, EnumSkill, EnumUserStatus } from '../utils/enum/enum';

export interface ProfileUserDb {
	id: number;
	lastname?: string | null;
	firstname?: string | null;
	birthdate: Date;
	phone: string | null;
	address?: string | null;
	city?: string | null;
	zip?: number | null;
	latitude?: number | null;
	longitude?: number | null;
	email: string;
	password: string;
	avatar?: string | null;
	created_at: Date;
	updated_at: Date;
	refreshToken?: string | null;
	skill: EnumSkill;
	task_id?: number | null;
	role: EnumRole;
	status: EnumUserStatus;
}
