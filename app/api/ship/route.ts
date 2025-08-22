import { NextRequest, NextResponse } from "next/server";

type Rate = {
  id: string;
  rate: string;
  carrier: string;
  service: string;
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { fromAddress, toAddress, pkg } = body;

    const shipmentRes = await fetch("https://api.easypost.com/v2/shipments", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.EASYPOST_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        shipment: {
          to_address: {
            name: toAddress.name,
            street1: toAddress.street1,
            city: toAddress.city,
            state: toAddress.state,
            zip: toAddress.zip,
            country: "US",
          },
          from_address: {
            name: fromAddress.name,
            street1: fromAddress.street1,
            city: fromAddress.city,
            state: fromAddress.state,
            zip: fromAddress.zip,
            country: "US",
          },
          parcel: {
            length: Number(pkg.length),
            width: Number(pkg.width),
            height: Number(pkg.height),
            weight: Number(pkg.weight),
          },
        },
      }),
    });

    const shipment = await shipmentRes.json();

    if (!shipment?.rates?.length) {
      return NextResponse.json(
        { error: "No rates found for this shipment" },
        { status: 400 }
      );
    }

    const cheapestRate = shipment.rates.reduce((prev: Rate, curr: Rate) =>
      parseFloat(curr.rate) < parseFloat(prev.rate) ? curr : prev
    );

    const buyRes = await fetch(
      `https://api.easypost.com/v2/shipments/${shipment.id}/buy`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.EASYPOST_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ rate: cheapestRate }),
      }
    );

    const bought = await buyRes.json();

    return NextResponse.json({
      labelUrl: bought.postage_label?.label_url,
      trackingCode: bought.tracking_code,
    });
  } catch (error: unknown) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to create shipment" },
      { status: 500 }
    );
  }
}
