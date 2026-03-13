export interface userSignup {
	birthdate: Date;
	email: string;
	password: string;
	confirm_password?: string;
}

export interface userSignin {
	email: string;
	password: string;
	role: string;
}

export interface userRegister {
	birthdate: Date;
	email: string;
	password: string;
}
