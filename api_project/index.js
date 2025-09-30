import express from "express";
import axios from "axios";

const app = express();
const port = 3000;
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
})
const api_key = "openuv-1ov8rmg5jx1ln-io";

app.use(express.static("public"));

app.get("/", async (req, res) => {
   try {
    const lat = 35.1983;
    const lng = -111.6513;
    const result = await axios.get("https://api.openuv.io/api/v1/uv", {
      headers: {
        "x-access-token": api_key,
      },
      params: {
        lat,
        lng,
      },
    });
   
   
    const uv = result.data.result.uv;
    let textColor = "#007BFF";

    let advice;
    if (uv < 3) {
      advice = "Sunscreen isn't needed right now.";
      textColor = "#4195efff";
    } else if (uv < 6) {
      advice = "Sunscreen recommended for extended outdoor activity.";
      textColor = "#a1b72eff";
    } else if (uv < 8) {
      advice = "Sunscreen heavily advised. Avoid prolonged outdoor exposure.";
      textColor = "#d92020ff";
    }
    
     res.render("index.ejs", {
      uv: uv.toFixed(1),
      advice,
      textColor,
    });
    } 

    
   
   catch (error) {
    console.error("Error fetching UV data:", error.message);
    res.status(500).send("Error fetching UV data.");
   }
});