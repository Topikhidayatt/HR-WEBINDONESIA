import React, { useEffect, useState } from "react";
import { CardTitle } from "reactstrap";
import { DoubleBar } from "./Charts";

const GendeAge = () => {
  const orderOverview = {
    labels: [
      "Usia <20 Thn",
      "Usia >20 Thn- 30< Thn",
      "Usia >30 Thn- 40< Thn",
      "Usia >40 Thn- 50< Thn",
      "Usia >50 Thn- 60< Thn",
      "Usia >60 Thn",
    ],
    dataUnit: "Total Employee",
    datasets: [
      {
        label: "Laki-laki",
        color: "#f98c45",
        backgroundColor: "#f98c45",
        barPercentage: 0.8,
        categoryPercentage: 0.6,
        data: [1740, 2500, 1820, 1200, 1600, 2500],
      },
      {
        label: "Perempuan",
        color: "#9cabff",
        backgroundColor: "#9cabff",
        barPercentage: 0.8,
        categoryPercentage: 0.6,
        data: [2420, 1820, 3000, 5000, 2450, 1820],
      },
    ],
  };
  return (
    <React.Fragment>
      <div className="card-title-group align-start mb-3">
        <CardTitle className="card-title">
          <h6 className="title">Employee by Age Group</h6>
        </CardTitle>
        <div>
          <span>
            <span className="dot dot-lg sq" style={{ background: "#f98c45" }}></span> Laki-laki
          </span>
          <span className="ms-3">
            <span className="dot dot-lg sq" style={{ background: "#9cabff" }}></span> Perempuan
          </span>
        </div>
      </div>
      <div className="nk-order-ovwg">
        <div className="nk-order-ovwg-ck">
          <DoubleBar state={orderOverview} />
        </div>
      </div>
    </React.Fragment>
  );
};
export default GendeAge;
