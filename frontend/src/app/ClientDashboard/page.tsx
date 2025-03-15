import React from "react";
import ClientDashboard from "./clientdashboard/page";
import Head from "./Head";

function page() {
  return (
    <div>
      <Head />
      <ClientDashboard/>
    </div>
  );
}

export default page;
