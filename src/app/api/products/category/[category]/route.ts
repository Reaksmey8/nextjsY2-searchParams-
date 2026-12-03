import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest,
  { params } : { params: Promise< {category: string} > }
){

  const { category } = await params;

  const response = await fetch(`${process.env.DUMMY_BASE_URL}/products`);

  const data = await response.json();

  return NextResponse.json(data);

}


