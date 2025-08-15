import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const repairs = await prisma.repair.findMany({
      orderBy: {
        createdAt: 'desc'
      },
      include: {
        customer: {
          select: {
            id: true,
            name: true,
            phone: true
          }
        },
        device: {
          select: {
            id: true,
            brand: true,
            model: true,
            deviceType: true
          }
        },
        parts: {
          include: {
            part: true
          }
        }
      }
    })

    return NextResponse.json(repairs)
  } catch (error) {
    console.error('Error fetching repairs:', error)
    return NextResponse.json(
      { error: 'Failed to fetch repairs' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      customerName,
      customerPhone,
      customerEmail,
      customerAddress,
      deviceBrand,
      deviceModel,
      deviceType,
      serialNumber,
      problemDescription,
      estimatedCost,
      warranty
    } = body

    if (!customerName || !customerPhone || !deviceBrand || !deviceModel || !deviceType || !problemDescription) {
      return NextResponse.json(
        { error: 'Required fields are missing' },
        { status: 400 }
      )
    }

    // Create or find customer
    let customer = await prisma.customer.findFirst({
      where: {
        phone: customerPhone
      }
    })

    if (!customer) {
      customer = await prisma.customer.create({
        data: {
          name: customerName,
          phone: customerPhone,
          email: customerEmail,
          address: customerAddress
        }
      })
    }

    // Create device
    const device = await prisma.device.create({
      data: {
        brand: deviceBrand,
        model: deviceModel,
        deviceType,
        serialNumber
      }
    })

    // Create repair
    const repair = await prisma.repair.create({
      data: {
        customerId: customer.id,
        deviceId: device.id,
        problemDescription,
        estimatedCost: estimatedCost ? parseFloat(estimatedCost) : null,
        warranty: warranty ? parseInt(warranty) : null,
        status: 'PENDING'
      },
      include: {
        customer: true,
        device: true
      }
    })

    return NextResponse.json(repair, { status: 201 })
  } catch (error) {
    console.error('Error creating repair:', error)
    return NextResponse.json(
      { error: 'Failed to create repair' },
      { status: 500 }
    )
  }
}
