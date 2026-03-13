import { EnumSkill } from '../../services/utils/enum/enum.ts'; // Adjust the import path accordingly

const TaskFaker = [
	{
		id: 1,
		name: 'CLEAN_SURFACES', // EnumTask
		description: 'Clean and sanitize surfaces in the event area',
		event_id: 101, // ID de l'événement associé
		created_at: new Date('2023-09-01T10:00:00Z'),
		updated_at: new Date('2023-09-01T12:00:00Z'),
		skills: EnumSkill.CLEAN_SURFACES, // EnumSkill requis pour cette tâche
		users: [], // liste des utilisateurs affectés à cette tâche (initialement vide)
		userTask: [], // liaison avec UserHasTask
	},
	{
		id: 2,
		name: 'SERVE_TABLE', // EnumTask
		description: 'Serve food and drinks at event tables',
		event_id: 102, // ID de l'événement associé
		created_at: new Date('2023-09-02T11:00:00Z'),
		updated_at: new Date('2023-09-02T13:00:00Z'),
		skills: EnumSkill.SERVE_TABLE, // EnumSkill requis pour cette tâche
		users: [], // liste des utilisateurs affectés
		userTask: [], // liaison avec UserHasTask
	},
	{
		id: 3,
		name: 'WELCOME_PUBLIC', // EnumTask
		description: 'Welcome the public and provide event information',
		event_id: 103, // ID de l'événement associé
		created_at: new Date('2023-09-03T09:00:00Z'),
		updated_at: new Date('2023-09-03T11:00:00Z'),
		skills: EnumSkill.WELCOME_PUBLIC, // EnumSkill requis
		users: [], // liste des utilisateurs affectés
		userTask: [], // liaison avec UserHasTask
	},
];

const faker = {
	datas: TaskFaker,
};

export { faker as taskFaker };
