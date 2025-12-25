window.onload = function () {
/* ********************************main-page service-graph-1*************************************************' */
var chart1 = new CanvasJS.Chart("chartContainer1", {
	theme: "light2", // "light1", "light2", "dark1", "dark2"
	exportEnabled: false,
	animationEnabled: true,
	title: {
		text: ""
	},
	data: [{
		type: "pie",
		startAngle: 25,
		toolTipContent: "<b>{label}</b>: {y}%",
		showInLegend: "true",
		legendText: "{label}",
		indexLabelFontSize: 16,
		indexLabel: "{label} - {y}%",
		dataPoints: [
			{ y: 25.08, label: "Marketing" },
			{ y: 18.34, label: "Project Services" },
			{ y: 20.34, label: "Tax Services" },
			{ y: 10.62, label: "Consultancy" },
			{ y: 26.02, label: "Accounting", exploded: true },
			{ y: 10.07, label: "Evaluation" },
		]
	}]
});
chart1.render();

/* *******************************main-page chart2******************************** */
var chart2 = new CanvasJS.Chart("chartContainer2", {
	theme: "light1", // "light1", "ligh2", "dark1", "dark2"
	animationEnabled: true,
	title: {
		text: ""
	},
	axisY: {
		title: "",
		prefix: "$",
		suffix: "",
		lineThickness: 0,
		includeZero: true
	},
	data: [{
		type: "waterfall",
		indexLabel: "{y}",
		indexLabelFontColor: "#EEEEEE",
		indexLabelPlacement: "inside",
		yValueFormatString: "#,##0",
		dataPoints: [
			{ label: "Sales",  y: 1273 },
			{ label: "Service", y: 623 },
			{ label: "Total Revenue", isIntermediateSum: true},
			{ label: "Research", y: -150 },
			{ label: "Marketing",  y: -226 },
			{ label: "Business", y: -632 },
			{ label: "Advertising", isCumulativeSum: true },
			{ label: "Taxes",  y: -264 },
			{ label: "Net Income",  isCumulativeSum: true }
		]
	}]
});
chart2.render();
}

/* ***********************Market-page chart-graph3************************* */
var chart3 = new CanvasJS.Chart("chartContainer3", {
	exportEnabled: false,
	animationEnabled: true,
	title:{
		text: ""
	},
	subtitles: [{
		text: ""
	}], 
	axisX: {
		title: ""
	},
	axisY: {
		title: "",
		titleFontColor: "#4F81BC",
		lineColor: "#4F81BC",
		labelFontColor: "#4F81BC",
		tickColor: "#4F81BC",
		includeZero: true
	},
	axisY2: {
		title: "",
		titleFontColor: "#C0504E",
		lineColor: "#C0504E",
		labelFontColor: "#C0504E",
		tickColor: "#C0504E",
		includeZero: true
	},
	toolTip: {
		shared: true
	},
	legend: {
		cursor: "pointer",
		itemclick: toggleDataSeries
	},
	data: [{
		type: "column",
		name: "Unique View",
		showInLegend: true,      
		yValueFormatString: "#,##0.# Views",
		dataPoints: [
			{ label: "Monday",  y: 19034.5 },
			{ label: "Tuesday", y: 20015 },
			{ label: "Friday", y: 25342 },
			{ label: "Saturday",  y: 20088 },
			{ label: "Sunday",  y: 28234 }
		]
	},
	{
		type: "column",
		name: "Ununique View",
		axisYType: "secondary",
		showInLegend: true,
		yValueFormatString: "#,##0.# Views",
		dataPoints: [
			{ label: "Monday", y: 210.5 },
			{ label: "Tuesday", y: 135 },
			{ label: "Friday", y: 425 },
			{ label: "Saturday", y: 130 },
			{ label: "Sunday", y: 528 }
		]
	}]
});
chart3.render();

function toggleDataSeries(e) {
	if (typeof (e.dataSeries.visible) === "undefined" || e.dataSeries.visible) {
		e.dataSeries.visible = false;
	} else {
		e.dataSeries.visible = true;
	}
	e.chart.render();
}

/* ***********************Market-page pie-graph4*************************** */
var chart4 = new CanvasJS.Chart("chartContainer4",
{
	theme: "light2",
	title:{
		text: ""
	},		
	data: [
	{       
		type: "pie",
		showInLegend: true,
		toolTipContent: "{y} - #percent %",
		yValueFormatString: "#,##0,,.## Million",
		legendText: "{indexLabel}",
		dataPoints: [
			{  y: 4181563, indexLabel: "Seo", exploded: true  },
			{  y: 2175498, indexLabel: "Email Marketing" },
			{  y: 3125844, indexLabel: "Rebranding" },
			{  y: 1727161, indexLabel: "Social Media" },
			{  y: 4303364, indexLabel: "Public Relation"},
			{  y: 1717786, indexLabel: "Product Launch"}
		]
	}
	]
});
chart4.render();

/* **********Modal tongle permission checkbox************************* */
var expanded = false;
function showCheckboxes() {
  var checkboxes = document.getElementById("checkboxes");
  if (!expanded) {
    checkboxes.style.display = "block";
    expanded = true;
  } else {
    checkboxes.style.display = "none";
    expanded = false;
  }
}
/* ***************************' */