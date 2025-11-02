import { useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table"
import { Search, Edit, Trash2, PlusCircle } from "lucide-react"
import { cn } from "@/lib/utils"

export default function Products() {
  const [search, setSearch] = useState("")

  const products = [
    {
      id: 1,
      name: "Wireless Mouse",
      sku: "WMX102",
      category: "Electronics",
      price: 799,
      stock: 45,
      image: "/assets/products/mouse.jpg",
      status: "Active",
    },
    {
      id: 2,
      name: "Bluetooth Speaker",
      sku: "BSX210",
      category: "Electronics",
      price: 1499,
      stock: 0,
      image: "/assets/products/speaker.jpg",
      status: "Out of Stock",
    },
    {
      id: 3,
      name: "Denim Jacket",
      sku: "DJK555",
      category: "Apparel",
      price: 2199,
      stock: 12,
      image: "/assets/products/jacket.jpg",
      status: "Active",
    },
    {
      id: 4,
      name: "Water Bottle",
      sku: "WBX901",
      category: "Accessories",
      price: 299,
      stock: 80,
      image: "/assets/products/bottle.jpg",
      status: "Active",
    },
  ]

  const filtered = products.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase()) ||
      item.sku.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center gap-3">
        <h1 className="text-3xl font-bold">Products</h1>
        <Button className="flex items-center gap-2">
          <PlusCircle size={18} /> Add Product
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4">
          <div className="flex items-center w-full sm:w-1/2">
            <Search className="mr-2 text-gray-500" size={18} />
            <Input
              placeholder="Search by product name, category, or SKU..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full"
            />
          </div>
        </CardContent>
      </Card>

      {/* Products Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Products</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filtered.map((item) => (
                <TableRow
                  key={item.id}
                  className={cn(
                    item.status === "Out of Stock" && "bg-red-50"
                  )}
                >
                  {/* Product + Image */}
                  <TableCell className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-md overflow-hidden bg-gray-100">
                      <image
                        src={item.image}
                        alt={item.name}
                        width={40}
                        height={40}
                        className="object-cover w-full h-full"
                      />
                    </div>
                    <span className="font-medium">{item.name}</span>
                  </TableCell>

                  <TableCell>{item.sku}</TableCell>
                  <TableCell>{item.category}</TableCell>
                  <TableCell>₹{item.price}</TableCell>
                  <TableCell>{item.stock}</TableCell>

                  {/* Status */}
                  <TableCell>
                    <Badge
                      variant={
                        item.status === "Active"
                          ? "default"
                          : "destructive"
                      }
                    >
                      {item.status}
                    </Badge>
                  </TableCell>

                  {/* Actions */}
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
