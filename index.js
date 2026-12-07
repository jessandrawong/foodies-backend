const express = require("express");
const cors = require("cors");
const path = require("path");
const pool = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

function handleError(error, res) {
    console.error(error.message);

    if (error.code === "23503") {
        return res.status(400).json({
            message: "Invalid author or category ID"
        });
    }

    if (error.code === "23505") {
        return res.status(409).json({
            message: "This record already exists"
        });
    }

    res.status(500).json({
        message: "Something went wrong on the server"
    });
}

function isValidId(id) {
    const number = Number(id);

    return Number.isInteger(number) &&
        number > 0 &&
        number <= 100000000;
}

function isValidText(value) {
    return typeof value === "string" &&
        value.trim().length > 0;
}

function isValidImage(image) {
    const images = [
        "",
        "gbp.jpg",
        "lgs.png",
        "at.png",
        "cc.png",
        "cgbp.jpg",
        "cmp.png"
    ];

    return images.includes(image);
}

app.get("/", function (req, res) {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/health", function (req, res) {
    res.json({
        message: "Foodies API is running"
    });
});

app.get("/test-db", async function (req, res) {
    try {
        const result = await pool.query(
            "SELECT * FROM recipes ORDER BY id"
        );

        res.json(result.rows);

    } catch (error) {
        handleError(error, res);
    }
});

app.get("/recipes", async function (req, res) {
    try {
        const result = await pool.query(`
            SELECT
                recipes.id,
                recipes.name,
                recipes.ingredients,
                recipes.author,
                recipes.category,
                recipes.instructions,
                recipes.image,
                users.name AS author_name,
                categories.name AS category_name
            FROM recipes
            JOIN users
                ON recipes.author = users.id
            JOIN categories
                ON recipes.category = categories.id
            ORDER BY recipes.id
        `);

        res.json(result.rows);

    } catch (error) {
        handleError(error, res);
    }
});

app.get("/recipes/:id", async function (req, res) {
    try {
        const id = req.params.id;

        if (!isValidId(id)) {
            return res.status(400).json({
                message: "Invalid recipe ID"
            });
        }

        const result = await pool.query(`
            SELECT
                recipes.id,
                recipes.name,
                recipes.ingredients,
                recipes.author,
                recipes.category,
                recipes.instructions,
                recipes.image,
                users.name AS author_name,
                categories.name AS category_name
            FROM recipes
            JOIN users
                ON recipes.author = users.id
            JOIN categories
                ON recipes.category = categories.id
            WHERE recipes.id = $1
        `, [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Recipe not found"
            });
        }

        res.json(result.rows[0]);

    } catch (error) {
        handleError(error, res);
    }
});

app.post("/recipes", async function (req, res) {
    try {
        const body = req.body || {};

        const name = body.name;
        const ingredients = body.ingredients;
        const author = body.author;
        const category = body.category;
        const instructions = body.instructions;

        let image = "";

        if (body.image !== undefined) {
            image = body.image;
        }

        if (
            !isValidText(name) ||
            !isValidText(ingredients) ||
            !isValidId(author) ||
            !isValidId(category) ||
            !isValidText(instructions)
        ) {
            return res.status(400).json({
                message: "Please complete all recipe fields correctly"
            });
        }

        if (name.trim().length > 150) {
            return res.status(400).json({
                message: "Recipe name is too long"
            });
        }

        if (!isValidImage(image)) {
            return res.status(400).json({
                message: "Invalid recipe picture"
            });
        }

        const result = await pool.query(`
            INSERT INTO recipes (
                name,
                ingredients,
                author,
                category,
                instructions,
                image
            )
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *
        `, [
            name.trim(),
            ingredients.trim(),
            author,
            category,
            instructions.trim(),
            image
        ]);

        res.status(201).json(result.rows[0]);

    } catch (error) {
        handleError(error, res);
    }
});

app.put("/recipes/:id", async function (req, res) {
    try {
        const id = req.params.id;
        const body = req.body || {};

        const name = body.name;
        const ingredients = body.ingredients;
        const author = body.author;
        const category = body.category;
        const instructions = body.instructions;
        const image = body.image;

        if (!isValidId(id)) {
            return res.status(400).json({
                message: "Invalid recipe ID"
            });
        }

        if (
            !isValidText(name) ||
            !isValidText(ingredients) ||
            !isValidId(author) ||
            !isValidId(category) ||
            !isValidText(instructions)
        ) {
            return res.status(400).json({
                message: "Please complete all recipe fields correctly"
            });
        }

        if (name.trim().length > 150) {
            return res.status(400).json({
                message: "Recipe name is too long"
            });
        }

        if (image !== undefined && !isValidImage(image)) {
            return res.status(400).json({
                message: "Invalid recipe picture"
            });
        }

        let result;

        if (image === undefined) {
            result = await pool.query(`
                UPDATE recipes
                SET
                    name = $1,
                    ingredients = $2,
                    author = $3,
                    category = $4,
                    instructions = $5
                WHERE id = $6
                RETURNING *
            `, [
                name.trim(),
                ingredients.trim(),
                author,
                category,
                instructions.trim(),
                id
            ]);
        } else {
            result = await pool.query(`
                UPDATE recipes
                SET
                    name = $1,
                    ingredients = $2,
                    author = $3,
                    category = $4,
                    instructions = $5,
                    image = $6
                WHERE id = $7
                RETURNING *
            `, [
                name.trim(),
                ingredients.trim(),
                author,
                category,
                instructions.trim(),
                image,
                id
            ]);
        }

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Recipe not found"
            });
        }

        res.json(result.rows[0]);

    } catch (error) {
        handleError(error, res);
    }
});

app.delete("/recipes/:id", async function (req, res) {
    try {
        const id = req.params.id;

        if (!isValidId(id)) {
            return res.status(400).json({
                message: "Invalid recipe ID"
            });
        }

        const result = await pool.query(`
            DELETE FROM recipes
            WHERE id = $1
            RETURNING *
        `, [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Recipe not found"
            });
        }

        res.json({
            message: "Recipe deleted successfully",
            recipe: result.rows[0]
        });

    } catch (error) {
        handleError(error, res);
    }
});

app.get("/users", async function (req, res) {
    try {
        const result = await pool.query(
            "SELECT id, name FROM users ORDER BY id"
        );

        res.json(result.rows);

    } catch (error) {
        handleError(error, res);
    }
});

app.post("/users", async function (req, res) {
    try {
        const body = req.body || {};

        const name = body.name;
        const email = body.email;

        if (!isValidText(name) || !isValidText(email)) {
            return res.status(400).json({
                message: "Name and email are required"
            });
        }

        const result = await pool.query(
            "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *",
            [name.trim(), email.trim()]
        );

        res.status(201).json(result.rows[0]);

    } catch (error) {
        handleError(error, res);
    }
});

app.get("/categories", async function (req, res) {
    try {
        const result = await pool.query(
            "SELECT * FROM categories ORDER BY id"
        );

        res.json(result.rows);

    } catch (error) {
        handleError(error, res);
    }
});

app.use(function (req, res) {
    res.status(404).json({
        message: "Endpoint not found"
    });
});

app.use(function (error, req, res, next) {
    if (error.type === "entity.parse.failed") {
        return res.status(400).json({
            message: "Invalid JSON format"
        });
    }

    handleError(error, res);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, function () {
    console.log("Foodies API is running on port " + PORT);
});