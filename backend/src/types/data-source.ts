import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Task } from '../entities/task';
import { User } from '../entities/user';
import { Session } from '../entities/session';
import { PG_HOST, PG_PORT, PG_USER, PG_PASSWORD, PG_DATABASE } from './config';

export const AppDataSource = new DataSource({
    type: 'postgres',
    host: PG_HOST,
    port: PG_PORT,
    username: PG_USER,
    password: PG_PASSWORD,
    database: PG_DATABASE,
    entities: [Task, User, Session],
    synchronize: true,
    logging: false,
});
