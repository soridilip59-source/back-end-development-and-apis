import express from "express";
import cors from "cors";

const app = express();

app.use(cors({ optionsSuccessStatus: 200 }));

app.use(express.static("public"));

app.get("/", (_req, res) => {
  res.sendFile(import.meta.dirname + "/views/index.html");
});

// Do not change code above this line
function handleTimestamp(req, res) {
  let date;

  if (req.params.date === undefined) {
    date = new Date();
  } else if (!isNaN(Number(req.params.date))) {
    date = new Date(Number(req.params.date));
  } else {
    date = new Date(req.params.date);
  }

  if (isNaN(date.getTime())) {
    return res.json({ error: "Invalid Date" });
  }

  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
}

// Date provided
app.get("/api/:date", handleTimestamp);

// Date not provided
app.get("/api", handleTimestamp);
// Do not change code below this line

const PORT = 8000;
const listener = app.listen(PORT, function () {
  console.log("Your app is listening on port " + listener.address().port);
});
