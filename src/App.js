import { createTheme, ThemeProvider } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import "./App.css";
import Container from "@mui/material/Container";
import CloudIcon from "@mui/icons-material/Cloud";
import Button from "@mui/material/Button";
import { useEffect, useState } from "react";
import moment from "moment";
import axios from "axios";
import { useTranslation } from "react-i18next";
import "moment/min/locales";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
const Theme = createTheme({
  typography: {
    fontFamily: ["IBM"],
  },
});
let Cancel = null;
moment.locale("ar");

function App() {
  console.log("me");
  const { t, i18n } = useTranslation();
  const [Temp, setTemp] = useState({
    temp: null,
    high: null,
    low: null,
    description: "",
    icon: null,
  });
  const [Language, setLanguage] = useState("ar");
  function handleLanguageClick() {
    if (Language === "ar") {
      setLanguage("en");
      i18n.changeLanguage("en");
      moment.locale("en");
    } else {
      setLanguage("ar");
      i18n.changeLanguage("ar");
      moment.locale("ar");
    }
    setTime(moment().format("LLL"));
  }

  const [time, setTime] = useState("");
  useEffect(() => {
    i18n.changeLanguage(Language);
  }, []);
  const [city, setCity] = useState("أربد");
  const [coordinates, setCoordinates] = useState({
    lat: 32.5568,
    lon: 35.8469,
  });
  const handleChangeCity = (event) => {
    const selectedCity = event.target.value;
    setCity(selectedCity);

    if (selectedCity === "Amman") {
      setCoordinates({ lat: 31.9544, lon: 35.9106 });
    } else if (selectedCity === "Zarqa") {
      setCoordinates({ lat: 32.0608, lon: 36.0942 });
    } else if (selectedCity === "Irbid") {
      setCoordinates({ lat: 32.5568, lon: 35.8469 });
    }
  };

  useEffect(() => {
    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?lat=${coordinates.lat}&lon=${coordinates.lon}&appid=c1b59d1c547b0b53029290bc27cc57df`,
        {
          cancelToken: new axios.CancelToken((c) => {
            Cancel = c;
          }),
        }
      )
      .then(function (response) {
        const temp = Math.round(response.data.main.temp - 272.15);
        const High = Math.round(response.data.main.temp_max - 272.15);
        const Low = Math.round(response.data.main.temp_min - 272.15);
        const Description = response.data.weather[0].description;
        const Icon = response.data.weather[0].icon;
        setTemp({
          ...temp,
          temp: temp,
          high: High,
          low: Low,
          description: Description,
          icon: Icon,
        });

        setTime(moment().format("LLL"));

        console.log(temp);
      })
      .catch(function (error) {
        // handle error
        console.log(error);
      });
    return () => {
      console.log("hi");
      Cancel();
    };
  }, [coordinates]);
  return (
    <ThemeProvider theme={Theme}>
      <div className="App">
        <Container maxWidth="sm">
          <div
            style={{
              height: "100vh",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                background: "#89a7c9",
                color: "white",
                padding: "10px",
                borderRadius: "15px",
                boxShadow: "0px 11px 1px rgba(0,0,0,0.5)",
                width: "100%",
              }}
              dir="rtl"
            >
              <div style={{ display: "flex" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "end",
                    justifyContent: "start",
                    marginRight: "20px",
                  }}
                  dir="rtl"
                >
                  <Typography
                    variant="h2"
                    style={{ marginRight: "20px", fontWeight: "600" }}
                  >
                    {t(city)}
                  </Typography>
                  <Typography variant="h5" style={{ marginRight: "20px" }}>
                    {time}
                  </Typography>
                </div>
              </div>
              <hr />
              <div style={{ display: "flex", justifyContent: "space-around" }}>
                <div>
                  <div>
                    <Typography variant="h1" style={{ textAlign: "right" }}>
                      {Temp.temp}

                      <img
                        src={`https://openweathermap.org/img/wn/${Temp.icon}@2x.png`}
                      />
                    </Typography>
                  </div>

                  <Typography variant="h6">{t(Temp.description)}</Typography>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <h5>
                      {t("low")}:{Temp.low}
                    </h5>
                    <h5 style={{ margin: "0px 10px" }}>|</h5>
                    <h5>
                      {t("High")}:{Temp.high}
                    </h5>
                  </div>
                </div>
                <CloudIcon style={{ fontSize: "200px", color: "white" }} />
              </div>
            </div>
            <div
              style={{
                marginTop: "5px",
                display: "flex",
                justifyContent: "end",
                width: "100%",
              }}
            >
              <FormControl
                variant="filled"
                sx={{ m: 1, minWidth: 120 }}
                style={{ background: "rgba(123, 119, 137, 0.5)" }}
              >
                <InputLabel id="demo-simple-select-label">City</InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  value={city}
                  label="city"
                  onChange={handleChangeCity}
                >
                  <MenuItem value="Irbid">Irbid</MenuItem>
                  <MenuItem value="Amman">Amman</MenuItem>
                  <MenuItem value="Zarqa">Zarqa</MenuItem>
                </Select>
              </FormControl>
            </div>
            <div
              style={{ display: "flex", justifyContent: "end", width: "100%" }}
              dir="rtl"
            >
              <Button
                variant="text"
                style={{ color: "white", marginTop: "20px" }}
                onClick={handleLanguageClick}
              >
                {t("Arabic")}
              </Button>
            </div>
          </div>
        </Container>
      </div>
    </ThemeProvider>
  );
}

export default App;
