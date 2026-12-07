
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE recipes (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    ingredients TEXT NOT NULL,
    author INTEGER NOT NULL REFERENCES users(id),
    category INTEGER NOT NULL REFERENCES categories(id),
    instructions TEXT NOT NULL
    ALTER TABLE public.users
ADD COLUMN IF NOT EXISTS email VARCHAR(255) UNIQUE;
ALTER TABLE public.recipes
ADD COLUMN IF NOT EXISTS image TEXT;
);

INSERT INTO categories (name)
VALUES
    ('Vegetarian'),
    ('Vegan'),
    ('Pescatarian');

INSERT INTO users (name)
VALUES
    ('Amelia Tan'),
    ('Sarah Lim'),
    ('Daniel Lee');

INSERT INTO recipes
    (name, ingredients, author, category, instructions)
VALUES
    (
        'Creamy Mushroom Pasta',
        'Pasta, mushrooms, garlic, cream, vegetarian cheese',
        1,
        1,
        'Boil the pasta. Fry mushrooms and garlic. Add cream and cheese, then mix with the pasta.'
    ),
    (
        'Chickpea Curry',
        'Chickpeas, coconut milk, onion, tomatoes, curry powder',
        2,
        2,
        'Fry the onion and curry powder. Add tomatoes, chickpeas and coconut milk. Simmer for 20 minutes.'
    ),
    (
        'Lemon Grilled Salmon',
        'Salmon, lemon, olive oil, garlic, black pepper',
        3,
        3,
        'Season the salmon with lemon, oil, garlic and pepper. Grill until cooked through.'
    ),
    (
        'Caprese Salad',
        'Tomatoes, mozzarella, basil, olive oil, balsamic vinegar',
        1,
        1,
        'Slice tomatoes and mozzarella. Arrange with basil and drizzle with olive oil and balsamic vinegar.'
    ),
    (
        'Avocado Toast',
        'Wholemeal bread, avocado, lemon juice, salt, pepper',
        2,
        2,
        'Toast the bread. Mash avocado with lemon juice, salt and pepper. Spread over the toast.'
    ),
    (
        'Garlic Butter Prawns',
        'Prawns, butter, garlic, lemon, parsley',
        3,
        3,
        'Melt butter and fry garlic. Add prawns and cook until opaque. Finish with lemon and parsley.'
    );
