
BEGIN;

CREATE TABLE IF NOT EXISTS project_volunteer (
    user_id INTEGER NOT NULL,
    project_id INTEGER NOT NULL,

    CONSTRAINT pk_project_volunteer
        PRIMARY KEY (user_id, project_id),

    CONSTRAINT fk_project_volunteer_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE,

    CONSTRAINT fk_project_volunteer_project
        FOREIGN KEY (project_id)
        REFERENCES service_project(project_id)
        ON DELETE CASCADE
);

COMMIT;
