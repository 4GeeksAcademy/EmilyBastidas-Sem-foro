
import React, { useState } from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";

//create your first component

function TrafficLight() {

	const [color, setColor] = useState("red");

	let buttonColor = () => {
		if (color === "red") setColor("yellow");
		else if (color === "yellow") setColor("green");
		else setColor("red");
	}

	return (

		<div className="traffic-container">
			<div className="traffic-stick"></div>
			<div className="traffic-light">
				<div
					onClick={() => setColor("red")}
					className={"light red" + (color === "red" ? " glow" : "")}></div>

				<div
					onClick={() => setColor("yellow")}
					className={"light yellow" + (color === "yellow" ? " glow" : "")}></div>

				<div
					onClick={() => setColor("green")}
					className={"light green" + (color === "green" ? " glow" : "")}></div>

			</div>

			<button onClick={buttonColor} className="buttonColor">Change Color!</button>

		</div>
	);
};

export default TrafficLight
