CREATE TABLE users (
  id         SERIAL PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  email      VARCHAR(150) NOT NULL UNIQUE,
  password   VARCHAR(255) NOT NULL,
  role       VARCHAR(20)  NOT NULL DEFAULT 'USER' CHECK (role IN ('USER', 'ADMIN')),
  created_at TIMESTAMP    NOT NULL DEFAULT NOW()
);

CREATE TABLE cats (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  age         INTEGER      NOT NULL CHECK (age >= 0),
  sex         VARCHAR(20)  NOT NULL CHECK (sex IN ('Macho', 'Hembra')),
  breed       VARCHAR(100),
  color       VARCHAR(50),
  description TEXT,
  personality TEXT,
  image_url   TEXT,
  status      VARCHAR(30)  NOT NULL DEFAULT 'AVAILABLE' CHECK (status IN ('AVAILABLE', 'ADOPTED')),
  created_at  TIMESTAMP    NOT NULL DEFAULT NOW()
);

CREATE TABLE favorites (
  id         SERIAL PRIMARY KEY,
  user_id    INTEGER   NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  cat_id     INTEGER   NOT NULL REFERENCES cats(id)  ON DELETE CASCADE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  CONSTRAINT favorites_user_cat_unique UNIQUE (user_id, cat_id)
);

CREATE TABLE user_preferences (
  id              SERIAL PRIMARY KEY,
  user_id         INTEGER NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  preferred_sex   VARCHAR(20),
  min_age         INTEGER,
  max_age         INTEGER,
  preferred_breed VARCHAR(100),
  updated_at      TIMESTAMP NOT NULL DEFAULT NOW()
);

INSERT INTO cats (name, age, sex, breed, color, description, personality, image_url, status) VALUES
('Mochi',   3,  'Hembra', 'Siamés',   'Crema y café',    'Mochi ama las cobijas calientitas y ronronea apenas la cargas.',          'Juguetona y cariñosa',   '/gatos/1.svg', 'AVAILABLE'),
('Canela',  10, 'Hembra', 'Mestizo',  'Naranja',         'Canela explora todo y se lleva bien con niños y otros gatos.',            'Curiosa y activa',       '/gatos/2.svg', 'AVAILABLE'),
('Tigre',   36, 'Macho',  'Atigrado', 'Gris rayado',     'Tigre es el compañero ideal para tardes de película.',                    'Tranquilo y sociable',   '/gatos/3.svg', 'AVAILABLE'),
('Luna',    4,  'Hembra', 'Angora',   'Blanco',          'Luna necesita un hogar paciente que le dé confianza.',                    'Dulce y tímida',         '/gatos/4.svg', 'AVAILABLE'),
('Simba',   14, 'Macho',  'Mestizo',  'Dorado',          'Simba corre tras cualquier pelotita y duerme sobre tus pies.',            'Valiente y juguetón',    '/gatos/5.svg', 'AVAILABLE'),
('Oreo',    40, 'Macho',  'Bicolor',  'Negro y blanco',  'Oreo es elegante, silencioso y muy limpio.',                              'Independiente y amable', '/gatos/6.svg', 'AVAILABLE'),
('Nube',    2,  'Hembra', 'Persa',    'Gris claro',      'Nube es una bolita de pelo que solo quiere dormir en tu regazo.',         'Calmada y dormilona',    '/gatos/4.svg', 'AVAILABLE'),
('Pelusa',  8,  'Hembra', 'Mestizo',  'Café con blanco', 'Pelusa persigue sombras y adora que le rasquen la barbilla.',             'Traviesa y cariñosa',    '/gatos/1.svg', 'AVAILABLE'),
('Max',     24, 'Macho',  'Mestizo',  'Naranja',         'Max saluda en la puerta y sigue a su familia por toda la casa.',          'Leal y sociable',        '/gatos/2.svg', 'AVAILABLE'),
('Bigotes', 60, 'Macho',  'Atigrado', 'Gris y negro',    'Bigotes es un señor tranquilo que busca un hogar sereno y con ventanas.', 'Sereno y observador',    '/gatos/3.svg', 'AVAILABLE');