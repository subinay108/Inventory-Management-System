import { useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table"
import { Search, Eye, CheckCircle, Trash2, PlusCircle } from "lucide-react"
import { cn } from "@/lib/utils"

export default function Orders() {
  const [search, setSearch] = useState("")

  const ordersData = [
    {
      id: "#ORD1001",
      customer: "Ravi Kumar",
      date: "2025-11-01",
      amount: 1240,
      payment: "Paid",
      status: "Delivered",
    },
    {
      id: "#ORD1002",
      customer: "Priya Sharma",
      date: "2025-11-01",
      amount: 3520,
      payment: "Pending",
      status: "Processing",
    },
    {
      id: "#ORD1003",
      customer: "Amit Singh",
      date: "2025-10-30",
      amount: 1840,
      payment: "Paid",
      status: "Shipped",
    },
    {
      id: "#ORD1004",
      customer: "Neha Patel",
      date: "2025-10-29",
      amount: 2280,
      payment: "Refunded",
      status: "Cancelled",
    },
  ]

  const filtered = ordersData.filter(
    (order) =>
      order.customer.toLowerCase().includes(search.toLowerCase()) ||
      order.id.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center gap-3">
        <h1 className="text-3xl font-bold">Orders</h1>
        <Button className="flex items-center gap-2">
          <PlusCircle size={18} /> Create Order
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4">
          <div className="flex items-center w-full sm:w-1/2">
            <Search className="mr-2 text-gray-500" size={18} />
            <Input
              placeholder="Search by order ID or customer name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full"
            />
          </div>
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filtered.map((order) => (
                <TableRow
                  key={order.id}
                  className={cn(
                    order.status === "Delivered" && "bg-green-50",
                    order.status === "Processing" && "bg-yellow-50",
                    order.status === "Cancelled" && "bg-red-50"
                  )}
                >
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>{order.customer}</TableCell>
                  <TableCell>{order.date}</TableCell>
                  <TableCell>₹{order.amount}</TableCell>

                  {/* Payment Badge */}
                  <TableCell>
                    <Badge
                      variant={
                        order.payment === "Paid"
                          ? "default"
                          : order.payment === "Pending"
                          ? "secondary"
                          : "outline"
                      }
                    >
                      {order.payment}
                    </Badge>
                  </TableCell>

                  {/* Delivery Status Badge */}
                  <TableCell>
                    <Badge
                      variant={
                        order.status === "Delivered"
                          ? "default"
                          : order.status === "Shipped"
                          ? "secondary"
                          : order.status === "Cancelled"
                          ? "destructive"
                          : "outline"
                      }
                    >
                      {order.status}
                    </Badge>
                  </TableCell>

                  {/* Actions */}
                  <TableCell className="text-right space-x-2">
                    <Button variant="outline" size="icon" title="View Details">
                      <Eye size={16} />
                    </Button>
                    {order.status !== "Delivered" && order.status !== "Cancelled" && (
                      <Button variant="outline" size="icon" title="Mark Delivered">
                        <CheckCircle size={16} />
                      </Button>
                    )}
                    <Button variant="destructive" size="icon" title="Delete Order">
                      <Trash2 size={16} />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
