import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity({ name: 'tasks' })
export class Task {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    username!: string;

    @Column()
    email!: string;

    @Column({ type: 'text' })
    text!: string;

    @Column({ name: 'is_completed', type: 'boolean', default: false })
    isCompleted!: boolean;

    @Column({ name: 'edited_by_admin', type: 'boolean', default: false })
    editedByAdmin!: boolean;

    @CreateDateColumn({ name: 'created_at' })
    createdAt!: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt!: Date;
}
