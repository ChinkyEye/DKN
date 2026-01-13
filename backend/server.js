const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const sqlite3 = require("sqlite3");

const app = express();
const PORT = 5000;
const db = new sqlite3.Database('UsersDB.db');


app.use(cors());
app.use(bodyParser.json());

db.run(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT UNIQUE,
    password TEXT,
    role INTEGER DEFAULT 0,
    region TEXT NULL,
    position TEXT NULL
  )
`);

db.run(`
  CREATE TABLE IF NOT EXISTS information (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT,
  region TEXT NOT NULL,
  user_id INTEGER,
  created_by INTEGER
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
  FOREIGN KEY (created_by) REFERENCES users(id)
  )
`);



// Log-In
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  console.log(email.toString());
  console.log(password.toString());

  db.get('SELECT * FROM users WHERE email = ? AND password = ?', [email.toString(), password.toString()], (err, row) => {

    if (err) {
      return res.json("Error")
    }

    if (!row) {
      return res.json("Error")
    }

    // return res.json("Success");
    return res.status(200).json({
      status: "Success",
      user: row,
    });
  })


})



// Sign-Up
app.post('/signup', (req, res) => {
  const { name, email, password } = req.body;

  console.log(name.toString());
  console.log(email.toString());
  console.log(password.toString());

  db.run('INSERT INTO users (name, email, password) VALUES (?, ?, ?)', [name.toString(), email.toString(), password.toString()], (err) => {

    if (err) {
      return res.json("Error")
    }

    return res.json("Success");
  })
})

app.post('/information/store', (req, res) => {
  console.log(req);
  const { title, description, region, created_by } = req.body;

  // console.log(name.toString());
  // console.log(email.toString());
  // console.log(password.toString());

  db.run('INSERT INTO information (title, description, region, created_by) VALUES (?, ?, ?, ?)', [title.toString(), description.toString(), region.toString(), created_by], (err) => {

    if (err) {
      return res.json("Error")
    }

    return res.json("Success");
  })
})


app.get("/information", (req, res) => {
  const userId = req.headers.userid;

  const sql = `
    SELECT 
      i.id,
      i.title,
      i.description,
      i.region,
      i.user_id,
      u.name AS updated_by_name
    FROM information i
    LEFT JOIN users u ON u.id = i.user_id
    WHERE i.created_by = ?
    ORDER BY i.id DESC
  `;

  db.all(sql, [userId], (err, rows) => {
    if (err) {
      console.error("Error fetching information:", err);
      return res.status(500).json({ message: "Failed to fetch information" });
    }

    res.status(200).json(rows);
  });
});


app.delete("/information/delete/:id", (req, res) => {
  const { id } = req.params;

  db.run(
    "DELETE FROM information WHERE id = ?",
    [id],
    function (err) {
      if (err) {
        return res.json({ message: "Error" });
      }
      return res.json({ message: "Deleted" });
    }
  );
});
app.get("/information/edit/:id", (req, res) => {
  const { id } = req.params;

  db.get("SELECT * FROM information WHERE id = ?", [id], (err, row) => {
    if (err) {
      console.error(err);
      return res.status(500).json("Error");
    }
    res.json(row);
  });
});

app.put("/information/update/:id", (req, res) => {
  const { id } = req.params;
  const { title, description, region,updated_by } = req.body;

  db.run(
    `UPDATE information 
     SET title = ?, description = ?, region = ?, user_id = ?
     WHERE id = ?`,
    [title, description, region, updated_by, id],
    (err) => {
      if (err) {
        console.error(err);
        return res.json("Error");
      }
      res.json("Success");
    }
  );
});

app.get("/detail", (req, res) => {
  const sql = `
    SELECT 
      i.id,
      i.title,
      i.description,
      i.region,
      i.user_id,
      u.name AS updated_by_name,
      u2.name AS created_by_name
    FROM information i
    LEFT JOIN users u ON u.id = i.user_id
    LEFT JOIN users u2 ON u2.id = i.created_by
    ORDER BY i.id DESC
  `;

  db.all(sql, [], (err, rows) => {
    if (err) {
      console.error("Error fetching information:", err);
      return res.status(500).json({ message: "Failed to fetch information" });
    }

    res.status(200).json(rows);
  });
});

app.get("/detail/edit/:id", (req, res) => {
  const { id } = req.params;

  db.get("SELECT * FROM information WHERE id = ?", [id], (err, row) => {
    if (err) {
      console.error(err);
      return res.status(500).json("Error");
    }
    res.json(row);
  });
});

app.put("/detail/update/:id", (req, res) => {
  const { id } = req.params;
  const { title, description, region,updated_by } = req.body;

  db.run(
    `UPDATE information 
     SET title = ?, description = ?, region = ?, user_id = ?
     WHERE id = ?`,
    [title, description, region, updated_by, id],
    (err) => {
      if (err) {
        console.error(err);
        return res.json("Error");
      }
      res.json("Success");
    }
  );
});



app.get('/staff', (req, res) => {
  const sql = "SELECT * FROM users WHERE role == 0 ";
  // console.log(rows);
  db.all(sql, [], (err, rows) => {
    if (err) {
      // console.error(err);
      return res.status(500).json("Error");
    }

    return res.json(rows);
  });
});

// app.post('/staff/store', (req, res) => {
//   console.log(req);
//   const { name, email, phone_no, region, position } = req.body;
//   db.run('INSERT INTO users (name, email, password, region, position) VALUES (?, ?, ?, ?, ?)', [name.toString(), email.toString(), phone_no.toString(),region.toString(),position.toString()], (err) => {

//     if (err) {
//       return res.json("Error")
//     }

//     return res.json("Success");
//   })
// })

app.post('/staff/store', (req, res) => {
  console.log(req.body);

  const { name, email, phone_no, region, position } = req.body;

  if (!name || !email || !phone_no) {
    return res.status(400).json("Missing required fields");
  }

  db.run(
    'INSERT INTO users (name, email, password, region, position) VALUES (?, ?, ?, ?, ?)',
    [name, email, phone_no, region, position],
    (err) => {
      if (err) {
        console.error(err);
        return res.status(500).json("Error");
      }
      return res.json("Success");
    }
  );
});

app.delete("/staff/delete/:id", (req, res) => {
  const { id } = req.params;

  db.run(
    "DELETE FROM users WHERE id = ?",
    [id],
    function (err) {
      if (err) {
        return res.json({ message: "Error" });
      }
      return res.json({ message: "Deleted" });
    }
  );
});

app.get("/staff/edit/:id", (req, res) => {
  const { id } = req.params;

  db.get("SELECT * FROM users WHERE id = ?", [id], (err, row) => {
    if (err) {
      return res.status(500).json("Error");
    }
    res.json(row);
  });
});

app.put("/staff/update/:id", (req, res) => {
  const { id } = req.params;
  const { name, email, phone_no, region, position } = req.body;

  db.run(
    `UPDATE users 
     SET name = ?, email = ?, password = ?, region = ?, position = ?
     WHERE id = ?`,
    [name, email, phone_no, region, position, id],
    (err) => {
      if (err) {
        console.error(err);
        return res.json("Error");
      }
      res.json("Success");
    }
  );
});




app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})