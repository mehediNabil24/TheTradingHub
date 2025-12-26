// app/api/account/numbers/route.ts
/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function GET(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const userId = url.searchParams.get("userId")!;

  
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

   
    if (!(userId in customerUrls)) {
      return NextResponse.json(
        { message: "ID not found in customer URLs" },
        { status: 404 }
      );
    }

    const customerUrl = customerUrls[userId];
    const getCustomerData = await axios.get(customerUrl);

    if (!getCustomerData?.data) {
      return NextResponse.json(
        { message: "Customer account data not found" },
        { status: 404 }
      );
    }



    const accounts = getCustomerData?.data?.Accounts || {};
    const accountNumbers: any[] = [];

    for (const key of Object.keys(accounts)) {
      const account = accounts[key];
      if (account && account["Account Number"]) {
        const nickname = account["NickName"] ? account["NickName"] : "Not Available NickName";
        accountNumbers.push({
          [nickname]: account["Account Number"]
        });
      }
    }
    return NextResponse.json(accountNumbers);

    
    // const cosmosClient = new CosmosClient({
    //   endpoint: process.env.COSMOS_DB_ENDPOINT!,
    //   key: process.env.COSMOS_DB_KEY!,
    // });
    // const database = cosmosClient.database("mydata");
    // const container = database.container("mycontainer");

    // const { resources: items } = await container.items.query("SELECT * FROM c").fetchAll();

    // const filteredItem = items.find((item: any) => item.id === userId);
    // if (!filteredItem) return NextResponse.json({ message: "ID not found" }, { status: 404 });

    // const accounts = filteredItem.Accounts || {};
    // const accountNumbers: any[] = [];

    // for (const key of Object.keys(accounts)) {
    //   const account = accounts[key];
    //   if (account && account["Account Number"]) {
    //     const nickname = account["NickName"] ? account["NickName"] : "Not Available NickName";
    //     accountNumbers.push({
    //       [nickname]: account["Account Number"]
    //     });
    //   }
    // }


    // return NextResponse.json(accountNumbers);
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
