/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function GET(req: NextRequest) {
  try {

   const url = new URL(req.url);
    const id = url.searchParams.get("id")!;
    const accountNumber = url.searchParams.get("accountNumber")!;
    const date = url.searchParams.get("date") || "all";
    const customerUrlList = await axios.get(
      "https://fintechdashboardstorage.blob.core.windows.net/datafiles/customer_links.json"
    );
    const customerUrls = customerUrlList?.data;

    if (!customerUrls || Object.keys(customerUrls).length === 0) {
      return NextResponse.json(
        { message: "No customer URLs found" },
        { status: 404 }
      );
    }

   
    if (!(id in customerUrls)) {
      return NextResponse.json(
        { message: "ID not found in customer URLs" },
        { status: 404 }
      );
    }

    const customerUrl = customerUrls[id];
    const getCustomerData = await axios.get(customerUrl);

    if (!getCustomerData?.data) {
      return NextResponse.json(
        { message: "Customer account data not found" },
        { status: 404 }
      );
    }

    const customer = getCustomerData.data;
    if (!customer.Accounts) {
      return NextResponse.json(
        { message: "No Accounts found for this customer" },
        { status: 404 }
      );
    }

    let foundAccount: any = null;
    for (const [key,  value] of Object.entries(customer.Accounts)) {
      console.log(key,'checkhing key is not isue for redome use ');
      if (
        typeof value === "object" &&
        value !== null &&
        "Account Number" in value &&
        Number(value["Account Number"]) === Number(accountNumber)
      ) {
        foundAccount = value;
        break;
      }
    }

    if (!foundAccount) {
      return NextResponse.json(
        { message: "Account not found for the given account number" },
        { status: 404 }
      );
    }

    const listFilter = [
      "Current Month History Data",
      "Last Week History Data",
      "Today History Data",
      "All History Data",
      "Last Month History Data"
    ];

    let keepKey = "";
    switch (date) {
      case "today":
        keepKey = "Today History Data";
        break;
     
        case "week":
        keepKey = "Last Week History Data";
        break;
     
        case "month":
        keepKey = "Current Month History Data";
        break;
      case "last_month":
        keepKey = "Last Month History Data";
        break;

      default:
        keepKey = "All History Data";
        break;
    }

   const filteredAccount = Object.entries(foundAccount).reduce(
      (acc: any, [key, value]) => {
        if (!listFilter.includes(key)) {
          acc[key] = value;
        } else if (key === keepKey) {
          acc[key] = value;
        }
        return acc;
      },
      {}
    );

    return NextResponse.json({
      id: id,
      Name: customer.Name,
      NickName: customer.NickName,
      Account: filteredAccount,
    });

    // const cosmosClient = new CosmosClient({
    //   endpoint: process.env.COSMOS_DB_ENDPOINT!,
    //   key: process.env.COSMOS_DB_KEY!,
    // });

    // const database = cosmosClient.database("mydata");
    // const container = database.container("mycontainer");

    // const { resources: items } = await container.items.query("SELECT * from c").fetchAll();

    // const filteredItem = items.find((item: any) => item.id === id);
    // if (!filteredItem) return NextResponse.json({ message: "ID not found" }, { status: 404 });

    // // find account by accountNumber
    // let account: any = null;
    // for (const key in filteredItem.Accounts) {
    //   if (filteredItem.Accounts[key]["Account Number"] === Number(accountNumber)) {
    //     account = filteredItem.Accounts[key];
    //     break;
    //   }
    // }

    // if (!account) return NextResponse.json({ message: "Account not found" }, { status: 404 });

    // // pick history key
    // let historyKey = "Last Month History Data";
    // if (date === "today") historyKey = "Today History Data";
    // if (date === "week") historyKey = "Last Week History Data";

    // // remove other history fields
    // const { 
    //   "Today History Data": _today,
    //   "Last Week History Data": _week,
    //   "Last Month History Data": _month,
    //   ...rest 
    // } = account;

    // const finalAccount = {
    //   ...rest,
    //   [historyKey]: account[historyKey],
    // };
    

    // return NextResponse.json({
    //   id: filteredItem.id,
    //   Name: filteredItem.Name,
    //   NickName: filteredItem.NickName,
    //   Account: finalAccount,
    // });
  } catch (err: unknown) {
    console.error(err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}


// object some ruls for work 

// *** 1. dot notation vlaue access 
// *** 2.  bracket notation vlaue access
// *** 3.  In mehthod diye check value asche ki na 
// *** 4.  HasOwnProperty diye check value asche ki na
// *** 5.  Object.keys() diye check value asche ki na
// *** 6.  Object.values() diye check value asche ki na
// *** 7.  Object.entries() diye check value asche ki na






