        const express = require('express');
        const app = express();
        const port = 3000; // Or any other desired port

        // Define a basic GET route
        app.get('/nunu', (req, res) => {
          res.send('Hello from Express!');
        });

        // Start the server
        app.listen(port, () => {
          console.log(`Server listening at http://localhost:${port}`);
        });