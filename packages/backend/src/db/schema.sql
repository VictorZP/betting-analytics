-- Таблица турниров
CREATE TABLE tournaments (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    sport VARCHAR(100) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    description TEXT,
    status VARCHAR(50) NOT NULL DEFAULT 'upcoming',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Таблица ставок
CREATE TABLE bets (
    id SERIAL PRIMARY KEY,
    tournament_id INTEGER REFERENCES tournaments(id),
    match VARCHAR(255) NOT NULL,
    bet_type VARCHAR(100) NOT NULL,
    odds DECIMAL(10,2) NOT NULL,
    stake DECIMAL(10,2) NOT NULL,
    bookmaker VARCHAR(100) NOT NULL,
    status VARCHAR(50) DEFAULT 'pending',
    result VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Индексы
CREATE INDEX idx_tournaments_status ON tournaments(status);
CREATE INDEX