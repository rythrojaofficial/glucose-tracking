import { populateForm } from "./forms.js";

let sections = [];
// form sections

let when = [
  { legend: "Read Day/Time" },
  
    {
    // What neighborhood/area are you leaving from
    question: "Date",
    name: "Date", // if necessary
    label: "", // if necessary label
    placeholder: "", // if necessary
    description: "", // if necessary
    type: "date", // text, name, email, number, checkbox, date, select, radio
    appendedOptions: [], // if necessary from type
    required: true, // true or false
  },
  {
    question: "am/pm?",
    name: "", // if necessary
    label: "", // if necessary label
    placeholder: "", // if necessary
    description: "", // if necessary
    type: "radio", // text, name, email, number, checkbox, date, select, radio
    appendedOptions: [
        "AM",
        "PM"
    ], // if necessary from type
    required: true, // true or false
  },
  {
    question: "Hour",
    name: "Hour", // if necessary
    label: "", // if necessary label
    placeholder: "", // if necessary
    description: "", // if necessary
    type: "number", // text, name, email, number, checkbox, date, select, radio
    appendedOptions: [], // if necessary from type
    required: true, // true or false
  },
{
    question: "Minute",
    name: "Minute", // if necessary
    label: "", // if necessary label
    placeholder: "", // if necessary
    description: "", // if necessary
    type: "number", // text, name, email, number, checkbox, date, select, radio
    appendedOptions: [], // if necessary from type
    required: true, // true or false
  },


];

sections.push(when);

let what = [
  { legend: "Read Info" },
  
    {
    // What neighborhood/area are you leaving from
    question: "mg/DL",
    name: "blood sugar", // if necessary
    label: "mg/DL", // if necessary label
    placeholder: "", // if necessary
    description: "", // if necessary
    type: "number", // text, name, email, number, checkbox, date, select, radio
    appendedOptions: [], // if necessary from type
    required: true, // true or false
  },
  {
    question: "Status",
    name: "", // if necessary
    label: "", // if necessary label
    placeholder: "", // if necessary
    description: "", // if necessary
    type: "checkbox", // text, name, email, number, checkbox, date, select, radio
    appendedOptions: [
        "fasted overnight",
        "before eating",
        "2hrs after healthy snack",
        "2hrs after cheat snack",
        "2hrs after healthy meal",
        "2hrs after cheat meal",
        "during workout",
        "before bedtime",
        "other: specify below"
    ], // if necessary from type
    required: false, // true or false
  },
  {
    question: "Notes",
    name: "Notes", // if necessary
    label: "Notes", // if necessary label
    placeholder: "", // if necessary
    description: "", // if necessary
    type: "textarea", // text, name, email, number, checkbox, date, select, radio
    appendedOptions: [], // if necessary from type
    required: true, // true or false
  },
];

sections.push(what);

//  form Information
let title = "Glucose Tracking";
let wednesdayBonus = {
  method: "POST",
  action: 'https://script.google.com/a/macros/mercenarytricking.com/s/AKfycbyRnit_5u3SAMbfxakZMPfXiXRz8StlKO33YIsagMPsrrAEkKZOcD918yCdEzQd3UhcuQ/exec', // check this
  styleSheet: "./test.css", // check this
  font: "https://fonts.google.com/specimen/Fira+Sans?stroke=Sans+Serif",
  title: title,
  id: title.replace(/ /g, "-"),
  description: "",
  sectionArray: sections,
  submitWheel: './assets/images/ouroboros-load-wheel.svg', // check this
  submitMessage: "Submitting. . . Please Wait 🙂",
  submitError: "*Please check fields",
};
populateForm(wednesdayBonus, document.querySelector("body"));
let today = new Date()
let date = document.querySelector('[name="Date"]')
    date.valueAsDate = today;
let hour = document.querySelector('[name="Hour"]');
let twelveHour = today.getHours();
    if (twelveHour > 12){
        twelveHour = twelveHour-12;
    }    
    hour.value = twelveHour;
let minute = document.querySelector('[name="Minute"]');
    minute.value = today.getMinutes();
