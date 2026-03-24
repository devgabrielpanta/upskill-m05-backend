USE mini_clickup;

-- 1. Inserir Utilizadores (2 users)
INSERT INTO
    Users (name, email, active)
VALUES
    ('John Doe', 'john.doe@example.com', TRUE),
    ('Jane Smith', 'jane.smith@example.com', TRUE);

-- 2. Inserir Tags (3 tags para dar variedade)
INSERT INTO
    Tags (title, color)
VALUES
    ('Backend', '#4F46E5'),
    ('Frontend', '#10B981'),
    ('Urgente', '#EF4444');

-- 3. Inserir Tarefas (5 tasks)
-- Nota: O user_id refere-se ao responsável (criador/dono) da tarefa
INSERT INTO
    Tasks (title, category, completed, user_id, completedAt)
VALUES
    (
        'Configurar Base de Dados MySQL',
        'Desenvolvimento',
        false,
        1,
        NULL
    ),
    (
        'Criar endpoints de Autenticação',
        'Desenvolvimento',
        TRUE,
        1,
        '2024-03-15 14:30:00'
    ),
    (
        'Desenhar protótipos no Figma',
        'Design',
        false,
        2,
        NULL
    ),
    (
        'Escrever documentação da API',
        'Documentação',
        false,
        2,
        NULL
    ),
    (
        'Corrigir bug no formulário de login',
        'Manutenção',
        false,
        1,
        NULL
    );

-- 4. Inserir Comentários
INSERT INTO
    Comments (task_id, user_id, text)
VALUES
    (1, 2, 'Vou começar a rever o DDL que enviaste.'),
    (
        3,
        1,
        'As cores estão ótimas, mas aumenta o contraste do botão.'
    ),
    (
        5,
        2,
        'Já repliquei o erro no meu ambiente local.'
    );

-- 5. Inserir Notificações
INSERT INTO
    Notifications (user_id, message, is_read)
VALUES
    (
        1,
        'A Jane comentou na sua tarefa "Configurar Base de Dados MySQL"',
        false
    ),
    (
        2,
        'Você foi atribuído à tarefa "Criar endpoints de Autenticação"',
        TRUE
    );

-- 6. Inserir Atribuições (Assignments - Task x Users)
-- Exemplo: A Jane (user 2) também vai ajudar o John (user 1) na tarefa 1 e 2
INSERT INTO
    Assignments (task_id, user_id)
VALUES
    (1, 2),
    (2, 2),
    (3, 1);

-- 7. Inserir Relação Tarefas x Tags (Task_Tags)
-- Exemplo: Tarefa 1 é Backend e Urgente
INSERT INTO
    Task_Tags (task_id, tag_id)
VALUES
    (1, 1),
    -- Task 1: Backend
    (1, 3),
    -- Task 1: Urgente
    (2, 1),
    -- Task 2: Backend
    (3, 2),
    -- Task 3: Frontend
    (5, 3);

-- Task 5: Urgente