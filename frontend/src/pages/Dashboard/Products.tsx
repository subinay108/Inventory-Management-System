import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Search, Edit, Trash2, PlusCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { getProducts, deleteProduct } from "@/lib/api";
import ProductForm from "@/components/product-form";
import { toast } from "sonner";

// Define the Product type
interface Product {
  _id?: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  image?: string;
  status?: string;
}

export default function Products() {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage] = useState(10); // You can make this configurable
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await getProducts(currentPage, productsPerPage);
        setProducts(response.data.products);
        setTotalPages(response.data.pages);
        setTotalProducts(response.data.total);
      } catch (err) {
        toast.error("Failed to fetch products");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [currentPage, productsPerPage]); // Re-fetch when page or productsPerPage changes

  const handleDelete = async (id: string) => {
    try {
      await deleteProduct(id);
      // After deletion, re-fetch products to update pagination correctly
      const response = await getProducts(currentPage, productsPerPage);
      setProducts(response.data.products);
      setTotalPages(response.data.pages);
      setTotalProducts(response.data.total);
      toast.success("Product deleted successfully");
    } catch (err) {
      toast.error("Failed to delete product");
    }
  };

  const handleSave = async () => {
    // After save, re-fetch products to update pagination correctly
    const response = await getProducts(currentPage, productsPerPage);
    setProducts(response.data.products);
    setTotalPages(response.data.pages);
    setTotalProducts(response.data.total);
    if (selectedProduct) {
      toast.success("Product updated successfully");
    } else {
      toast.success("Product created successfully");
    }
  };

  const openForm = (product: Product | null = null) => {
    setSelectedProduct(product);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setSelectedProduct(null);
    setIsFormOpen(false);
  };

  // Local filtering (only filters current page's products)
  const filteredProducts = products.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase()) ||
      (item.sku && item.sku.toLowerCase().includes(search.toLowerCase()))
  );

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center gap-3">
        <h1 className="text-3xl font-bold">Products</h1>
        <Button className="flex items-center gap-2" onClick={() => openForm()}>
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
          <CardTitle>All Products ({totalProducts})</CardTitle>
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
              {filteredProducts.map((item) => (
                <TableRow
                  key={item._id}
                  className={cn(
                    item.stock > 0
                      ? ""
                      : "bg-red-50" // Assuming status is derived from stock
                  )}
                >
                  {/* Product + Image */}
                  <TableCell className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-md overflow-hidden bg-gray-100">
                      <img
                        src={item.image || '/assets/products/placeholder.jpg'}
                        alt={item.name}
                        width={40}
                        height={40}
                        className="object-.cover w-full h-full"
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
                        item.stock > 0
                          ? "default"
                          : "destructive"
                      }
                    >
                      {item.stock > 0 ? "Active" : "Out of Stock"}
                    </Badge>
                  </TableCell>

                  {/* Actions */}
                  <TableCell className="text-right space-x-2">
                    <Button variant="outline" size="icon" onClick={() => openForm(item)}>
                      <Edit size={16} />
                    </Button>
                    <Button variant="destructive" size="icon" onClick={() => handleDelete(item._id!)}>
                      <Trash2 size={16} />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Pagination Controls */}
          <div className="flex justify-between items-center mt-4">
            <Button
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
            >
              Previous
            </Button>
            <span>
              Page {currentPage} of {totalPages}
            </span>
            <Button
              onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
            >
              Next
            </Button>
          </div>
        </CardContent>
      </Card>
      <ProductForm
        isOpen={isFormOpen}
        onClose={closeForm}
        onSave={handleSave}
        product={selectedProduct}
      />
    </div>
  );
}
