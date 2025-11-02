import { useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table"
import { Search, Edit, Trash2, PlusCircle } from "lucide-react"
import { cn } from "@/lib/utils"

export default function Inventory() {
  const [search, setSearch] = useState("")

  const inventoryData = [
    { id: 1, name: "Wireless Mouse", sku: "WMX102", stock: 45, category: "Electronics", supplier: "TechWorld", status: "In Stock" },
    { id: 2, name: "Keyboard", sku: "KBX210", stock: 12, category: "Electronics", supplier: "TechWorld", status: "Low Stock" },
    { id: 3, name: "Denim Jacket", sku: "DJK555", stock: 0, category: "Apparel", supplier: "UrbanCloth", status: "Out of Stock" },
    { id: 4, name: "Water Bottle", sku: "WBX901", stock: 80, category: "Accessories", supplier: "PureLife", status: "In Stock" },
  ]

  const filtered = inventoryData.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase()) ||
    item.supplier.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center gap-3">
        <h1 className="text-3xl font-bold">Inventory</h1>
        <Button className="flex items-center gap-2">
          <PlusCircle size={18} /> Add Product
        </Button>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardContent className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4">
          <div className="flex items-center w-full sm:w-1/2">
            <Search className="mr-2 text-gray-500" size={18} />
            <Input
              placeholder="Search products, categories, suppliers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full"
            />
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>Stock Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Supplier</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filtered.map((item) => (
                <TableRow
                  key={item.id}
                  className={cn(
                    item.status === "Low Stock" && "bg-yellow-50",
                    item.status === "Out of Stock" && "bg-red-50"
                  )}
                >
                  <TableCell className="font-medium">{item.name}</TableCell>
                  <TableCell>{item.sku}</TableCell>
                  <TableCell>{item.stock}</TableCell>
                  <TableCell>{item.category}</TableCell>
                  <TableCell>{item.supplier}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        item.status === "In Stock"
                          ? "default"
                          : item.status === "Low Stock"
                          ? "secondary"
                          : "destructive"
                      }
                    >
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button variant="outline" size="icon">
                      <Edit size={16} />
                    </Button>
                    <Button variant="destructive" size="icon">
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
