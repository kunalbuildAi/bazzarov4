"use client";

import * as React from "react";
import Link from "next/link";
import {
  TrendingUp,
  Package,
  Sparkles,
  ShoppingBag,
  Plus,
  ArrowUpRight,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Eye,
  Settings,
  Download,
  AlertCircle
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/Badge";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  email: string;
  items: string;
  amount: number;
  date: string;
  status: "Fulfilled" | "Crafting" | "Pending Hallmarking" | "Dispatched";
  payment: "Paid (Razorpay)" | "Paid (Stripe)" | "COD";
  city: string;
}

interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  line: "Joaillerie" | "Carry Studio";
  material: string;
  stock: number;
  price: number;
  status: "In Stock" | "Low Stock" | "Crafting Batch";
}

const INITIAL_ORDERS: Order[] = [
  {
    id: "ord-1",
    orderNumber: "BAZ-8821",
    customerName: "Aanya Singhania",
    email: "aanya.s@studio.in",
    items: "Sculpted Drop Earrings (18K Vermeil) × 1",
    amount: 1299,
    date: "Today, 18:42",
    status: "Crafting",
    payment: "Paid (Razorpay)",
    city: "Mumbai, Bandra West",
  },
  {
    id: "ord-2",
    orderNumber: "BAZ-8820",
    customerName: "Tara Deshmukh",
    email: "tara.desh@gmail.com",
    items: "Orbit Ring (US 7) × 1, Solis Amulet × 1",
    amount: 2498,
    date: "Today, 16:15",
    status: "Pending Hallmarking",
    payment: "Paid (Razorpay)",
    city: "New Delhi, Vasant Vihar",
  },
  {
    id: "ord-3",
    orderNumber: "BAZ-8819",
    customerName: "Rohit Varma",
    email: "r.varma@consulting.com",
    items: "Archival Everyday Tote (18oz Canvas) × 2",
    amount: 1798,
    date: "Yesterday",
    status: "Dispatched",
    payment: "Paid (Stripe)",
    city: "Bengaluru, Indiranagar",
  },
  {
    id: "ord-4",
    orderNumber: "BAZ-8818",
    customerName: "Dr. Mihir Kulkarni",
    email: "mihir.k@aims.edu",
    items: "Form Ring (US 8) × 1",
    amount: 999,
    date: "Yesterday",
    status: "Fulfilled",
    payment: "Paid (Razorpay)",
    city: "Pune, Koregaon Park",
  },
  {
    id: "ord-5",
    orderNumber: "BAZ-8817",
    customerName: "Mira Rajput",
    email: "mira.r@couture.co",
    items: "Contour Hoops × 1, Solis Cuff × 1",
    amount: 2698,
    date: "Oct 09",
    status: "Fulfilled",
    payment: "Paid (Razorpay)",
    city: "Jaipur, C-Scheme",
  },
];

const INITIAL_INVENTORY: InventoryItem[] = [
  {
    id: "inv-1",
    sku: "BZ-J-EAR-01",
    name: "Sculpted Drop Earrings",
    line: "Joaillerie",
    material: "18K Vermeil / 925 Silver",
    stock: 24,
    price: 1299,
    status: "In Stock",
  },
  {
    id: "inv-2",
    sku: "BZ-J-RNG-02",
    name: "Orbit Ring (US 7)",
    line: "Joaillerie",
    material: "18K Vermeil / 925 Silver",
    stock: 6,
    price: 899,
    status: "Low Stock",
  },
  {
    id: "inv-3",
    sku: "BZ-J-PEN-03",
    name: "Solis Talisman Amulet",
    line: "Joaillerie",
    material: "Molten 18K Vermeil",
    stock: 18,
    price: 1599,
    status: "In Stock",
  },
  {
    id: "inv-4",
    sku: "BZ-C-TOT-01",
    name: "Archival Everyday Tote",
    line: "Carry Studio",
    material: "18oz Heavy Canvas",
    stock: 42,
    price: 899,
    status: "In Stock",
  },
  {
    id: "inv-5",
    sku: "BZ-J-CUF-05",
    name: "Solis Sculpted Cuff",
    line: "Joaillerie",
    material: "Solid 925 Silver / 18K Coat",
    stock: 3,
    price: 1899,
    status: "Low Stock",
  },
];

export default function AdminDashboardPage() {
  const [orders, setOrders] = React.useState<Order[]>(INITIAL_ORDERS);
  const [inventory, setInventory] = React.useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [selectedOrder, setSelectedOrder] = React.useState<Order | null>(null);
  const [searchQuery, setSearchQuery] = React.useState("");

  // New Product Modal State
  const [isAddProductOpen, setIsAddProductOpen] = React.useState(false);
  const [newTitle, setNewTitle] = React.useState("");
  const [newSku, setNewSku] = React.useState("");
  const [newLine, setNewLine] = React.useState<"Joaillerie" | "Carry Studio">("Joaillerie");
  const [newMaterial, setNewMaterial] = React.useState("18K Gold Vermeil over 925 Silver");
  const [newPrice, setNewPrice] = React.useState("1499");
  const [newStock, setNewStock] = React.useState("20");

  function handleCreateProduct(e: React.FormEvent) {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newItem: InventoryItem = {
      id: `inv-${Date.now()}`,
      sku: newSku.trim() || `BZ-NEW-${Math.floor(100 + Math.random() * 900)}`,
      name: newTitle.trim(),
      line: newLine,
      material: newMaterial,
      stock: parseInt(newStock) || 10,
      price: parseInt(newPrice) || 999,
      status: parseInt(newStock) < 5 ? "Low Stock" : "In Stock",
    };

    setInventory([newItem, ...inventory]);
    setIsAddProductOpen(false);
    setNewTitle("");
    setNewSku("");
  }

  const filteredOrders = orders.filter(
    (o) =>
      o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.items.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-canvas text-ink py-10 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Top Atelier Admin Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-line/60">
          <div>
            <div className="flex items-center gap-3">
              <span className="micro-label text-caramel tracking-widest-plus">
                BAZZARO ATELIER · BACKOFFICE CONSOLE
              </span>
              <Badge variant="foil" className="text-[9px]">
                Live Production
              </Badge>
            </div>
            <h1 className="serif-display text-2xl sm:text-3xl text-espresso mt-1">
              Atelier Management & Dispatch
            </h1>
            <p className="text-xs text-ink/70 mt-0.5">
              Paris & Jaipur Studio Operations · 18K Joaillerie & 18oz Canvas Registry
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link href="/" className="inline-block">
              <Button variant="outline" size="sm">
                View Live Storefront ↗
              </Button>
            </Link>

            <Dialog open={isAddProductOpen} onOpenChange={setIsAddProductOpen}>
              <DialogTrigger asChild>
                <Button variant="caramel" size="sm" className="gap-1.5">
                  <Plus className="h-4 w-4" />
                  <span>New Atelier Edition</span>
                </Button>
              </DialogTrigger>

              <DialogContent className="max-w-md sm:max-w-lg">
                <form onSubmit={handleCreateProduct}>
                  <DialogHeader>
                    <DialogTitle>Register New Atelier Edition</DialogTitle>
                    <DialogDescription>
                      Add a handcrafted fine jewellery cast or archival canvas carry edition to the catalog.
                    </DialogDescription>
                  </DialogHeader>

                  <div className="p-6 space-y-4">
                    <div>
                      <label className="micro-label text-ink/80 block mb-1.5">
                        Edition Title *
                      </label>
                      <Input
                        placeholder="e.g. Solis Intaglio Signet Ring"
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="micro-label text-ink/80 block mb-1.5">
                          SKU Identifier
                        </label>
                        <Input
                          placeholder="BZ-J-SIG-04"
                          value={newSku}
                          onChange={(e) => setNewSku(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="micro-label text-ink/80 block mb-1.5">
                          Atelier Line
                        </label>
                        <Select
                          value={newLine}
                          onChange={(e) => setNewLine(e.target.value as "Joaillerie" | "Carry Studio")}
                        >
                          <option value="Joaillerie">BAZZARO Joaillerie</option>
                          <option value="Carry Studio">BAZZARO Carry Studio</option>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="micro-label text-ink/80 block mb-1.5">
                          Price (₹ INR) *
                        </label>
                        <Input
                          type="number"
                          placeholder="1499"
                          value={newPrice}
                          onChange={(e) => setNewPrice(e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <label className="micro-label text-ink/80 block mb-1.5">
                          Batch Stock (Units)
                        </label>
                        <Input
                          type="number"
                          placeholder="20"
                          value={newStock}
                          onChange={(e) => setNewStock(e.target.value)}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="micro-label text-ink/80 block mb-1.5">
                        Material & Hallmark Spec
                      </label>
                      <Input
                        value={newMaterial}
                        onChange={(e) => setNewMaterial(e.target.value)}
                        placeholder="18K Gold Vermeil over 925 Silver"
                      />
                    </div>
                  </div>

                  <DialogFooter>
                    <DialogClose asChild>
                      <Button variant="ghost" type="button">
                        Cancel
                      </Button>
                    </DialogClose>
                    <Button variant="default" type="submit">
                      Register to Atelier
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* 4 Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <span className="micro-label text-muted">Weekly Volume</span>
              <TrendingUp className="h-4 w-4 text-caramel" />
            </CardHeader>
            <CardContent>
              <div className="font-serif text-2xl font-normal text-espresso">
                ₹1,48,200
              </div>
              <p className="text-[11px] text-emerald-700 font-medium mt-1">
                +24.6% vs previous drop
              </p>
            </CardContent>
            <CardFooter className="py-2.5 bg-canvas/40 border-t border-line/40 text-[10px] text-muted font-mono">
              64 Pieces Handcrafted & Shipped
            </CardFooter>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <span className="micro-label text-muted">Active Editions</span>
              <Package className="h-4 w-4 text-cocoa" />
            </CardHeader>
            <CardContent>
              <div className="font-serif text-2xl font-normal text-espresso">
                {inventory.length} Editions
              </div>
              <p className="text-[11px] text-ink/70 mt-1">
                2 Lines in rotation (Vermeil & Canvas)
              </p>
            </CardContent>
            <CardFooter className="py-2.5 bg-canvas/40 border-t border-line/40 text-[10px] text-muted font-mono">
              Next batch: Solis Intaglio Rings
            </CardFooter>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <span className="micro-label text-muted">Pending Dispatches</span>
              <Clock className="h-4 w-4 text-amber-700" />
            </CardHeader>
            <CardContent>
              <div className="font-serif text-2xl font-normal text-espresso">
                {orders.filter((o) => o.status !== "Fulfilled").length} Orders
              </div>
              <p className="text-[11px] text-amber-800 font-medium mt-1">
                2 Require BIS Hallmarking Verification
              </p>
            </CardContent>
            <CardFooter className="py-2.5 bg-canvas/40 border-t border-line/40 text-[10px] text-muted font-mono">
              Courier pickup: BlueDart Express (18:00)
            </CardFooter>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <span className="micro-label text-muted">Concierge Inquiries</span>
              <Sparkles className="h-4 w-4 text-caramel" />
            </CardHeader>
            <CardContent>
              <div className="font-serif text-2xl font-normal text-espresso">
                6 VIP Inquiries
              </div>
              <p className="text-[11px] text-ink/70 mt-1">
                Bespoke suites & Corporate Gifting
              </p>
            </CardContent>
            <CardFooter className="py-2.5 bg-canvas/40 border-t border-line/40 text-[10px] text-muted font-mono">
              Average response time: 24 mins
            </CardFooter>
          </Card>
        </div>

        {/* Tabs for Operations */}
        <Tabs defaultValue="orders" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <TabsList>
              <TabsTrigger value="orders" className="gap-2">
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>Orders & Dispatches ({orders.length})</span>
              </TabsTrigger>
              <TabsTrigger value="inventory" className="gap-2">
                <Package className="h-3.5 w-3.5" />
                <span>Atelier Inventory ({inventory.length})</span>
              </TabsTrigger>
              <TabsTrigger value="concierge" className="gap-2">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Bespoke Concierge</span>
              </TabsTrigger>
            </TabsList>

            {/* Quick search input */}
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted" />
              <Input
                placeholder="Search orders, clients, SKUs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-9 text-xs"
              />
            </div>
          </div>

          {/* TAB 1: ORDERS */}
          <TabsContent value="orders">
            <Card>
              <CardHeader className="px-6 py-4 border-b border-line/60">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl">Recent Atelier Orders</CardTitle>
                    <CardDescription>
                      Real-time client orders, artisanal hallmarking statuses, and dispatches.
                    </CardDescription>
                  </div>
                  <Badge variant="outline" className="hidden sm:inline-flex">
                    Auto-refresh active
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-0 overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Order</TableHead>
                      <TableHead>Patron</TableHead>
                      <TableHead>Editions Ordered</TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead>Payment</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredOrders.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="font-mono text-xs font-medium text-espresso">
                          {order.orderNumber}
                          <span className="block text-[10px] text-muted font-sans">{order.date}</span>
                        </TableCell>
                        <TableCell>
                          <div className="font-medium text-ink">{order.customerName}</div>
                          <div className="text-[11px] text-muted">{order.city}</div>
                        </TableCell>
                        <TableCell className="text-xs text-ink/80 max-w-xs truncate">
                          {order.items}
                        </TableCell>
                        <TableCell className="font-serif text-sm font-medium text-espresso">
                          ₹{order.amount.toLocaleString("en-IN")}
                        </TableCell>
                        <TableCell className="text-xs text-muted">
                          {order.payment}
                        </TableCell>
                        <TableCell>
                          {order.status === "Fulfilled" && (
                            <Badge variant="success">Fulfilled</Badge>
                          )}
                          {order.status === "Dispatched" && (
                            <Badge variant="caramel">Dispatched</Badge>
                          )}
                          {order.status === "Crafting" && (
                            <Badge variant="outline">Crafting in Studio</Badge>
                          )}
                          {order.status === "Pending Hallmarking" && (
                            <Badge variant="foil">BIS Hallmarking</Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedOrder(order)}
                            className="h-8 px-2.5 text-xs text-cocoa hover:text-espresso"
                          >
                            <Eye className="h-3.5 w-3.5 mr-1" />
                            Details
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAB 2: INVENTORY */}
          <TabsContent value="inventory">
            <Card>
              <CardHeader className="px-6 py-4 border-b border-line/60">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl">Atelier Batch Inventory</CardTitle>
                    <CardDescription>
                      Stock levels across Jaipur joaillerie cast rooms and Ahmedabad canvas looms.
                    </CardDescription>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsAddProductOpen(true)}
                    className="gap-1.5"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Quick Add</span>
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0 overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>SKU</TableHead>
                      <TableHead>Edition Name</TableHead>
                      <TableHead>Atelier Line</TableHead>
                      <TableHead>Materials / Spec</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Units Left</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {inventory.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell className="font-mono text-xs text-muted">
                          {item.sku}
                        </TableCell>
                        <TableCell className="font-medium text-espresso">
                          {item.name}
                        </TableCell>
                        <TableCell>
                          <Badge variant={item.line === "Joaillerie" ? "caramel" : "muted"}>
                            {item.line}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-xs text-ink/70">
                          {item.material}
                        </TableCell>
                        <TableCell className="font-serif text-sm font-medium">
                          ₹{item.price.toLocaleString("en-IN")}
                        </TableCell>
                        <TableCell className="font-mono text-xs">
                          {item.stock} pcs
                        </TableCell>
                        <TableCell>
                          {item.status === "In Stock" && (
                            <Badge variant="success">In Stock</Badge>
                          )}
                          {item.status === "Low Stock" && (
                            <Badge variant="caramel">Low Stock (&lt;10)</Badge>
                          )}
                          {item.status === "Crafting Batch" && (
                            <Badge variant="outline">In Production</Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAB 3: CONCIERGE */}
          <TabsContent value="concierge">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle className="text-xl">High-Value Client Inquiries</CardTitle>
                  <CardDescription>
                    Custom hallmarked bridal suites, anniversary gifts, and corporate keepsake orders.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    {
                      client: "Devika & Arman Mehta",
                      type: "Custom Wedding Favors",
                      note: "Request for 120 custom screenprinted 18oz carryalls with couple initials in gold foil.",
                      value: "₹84,000",
                      time: "2 hours ago",
                    },
                    {
                      client: "Vogue India Style Desk",
                      type: "Editorial Pull Request",
                      note: "Pull request for SS26 'Solis Joaillerie' molten earrings and cuff for upcoming cover feature.",
                      value: "Press Pull",
                      time: "5 hours ago",
                    },
                    {
                      client: "Oberoi Luxury Hotels",
                      type: "Bespoke Suite Gifting",
                      note: "Inquiry for 50 branded Solis Amulet keepsakes in velvet coffrets for Presidential Suite guests.",
                      value: "₹1,15,000",
                      time: "Yesterday",
                    },
                  ].map((inq, idx) => (
                    <div
                      key={idx}
                      className="p-4 border border-line bg-surface/60 rounded-none flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-serif text-base font-medium text-espresso">
                            {inq.client}
                          </span>
                          <Badge variant="foil" className="text-[9px]">
                            {inq.type}
                          </Badge>
                        </div>
                        <p className="text-xs text-ink/80 mt-1 leading-relaxed">
                          {inq.note}
                        </p>
                        <span className="text-[10px] text-muted block mt-1">
                          Received {inq.time}
                        </span>
                      </div>
                      <div className="flex sm:flex-col items-center sm:items-end justify-between shrink-0">
                        <span className="font-serif text-sm font-semibold text-cocoa">
                          {inq.value}
                        </span>
                        <Button variant="outline" size="sm" className="mt-2 text-xs">
                          Open Thread
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Concierge Notes */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Atelier Protocol</CardTitle>
                  <CardDescription>Jaipur & Paris studio guidelines.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 text-xs text-ink/75 leading-relaxed">
                  <div className="p-3 bg-canvas border border-line/60">
                    <span className="font-medium text-espresso block mb-1">
                      18K Vermeil Standard
                    </span>
                    All joaillerie orders undergo 2.5 micron electro-plating with certified 925 silver cores.
                  </div>
                  <div className="p-3 bg-canvas border border-line/60">
                    <span className="font-medium text-espresso block mb-1">
                      Canvas Screenprint QA
                    </span>
                    Cold-cure screenprinting passes 30-wash colorfastness checks before dispatch.
                  </div>
                  <div className="p-3 bg-canvas border border-line/60">
                    <span className="font-medium text-espresso block mb-1">
                      Bespoke Monogramming
                    </span>
                    Laser intaglio monograms take 48 hours crafting time.
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Order Details Inspection Dialog */}
        {selectedOrder && (
          <Dialog open={!!selectedOrder} onOpenChange={(open) => !open && setSelectedOrder(null)}>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <div className="flex items-center justify-between">
                  <span className="micro-label text-caramel">Order Manifest</span>
                  <Badge variant="foil">{selectedOrder.status}</Badge>
                </div>
                <DialogTitle className="text-2xl mt-1">
                  {selectedOrder.orderNumber}
                </DialogTitle>
                <DialogDescription>
                  Placed by {selectedOrder.customerName} ({selectedOrder.email}) on {selectedOrder.date}
                </DialogDescription>
              </DialogHeader>

              <div className="p-6 space-y-4">
                <div className="p-4 bg-canvas border border-line/60 space-y-2">
                  <span className="micro-label text-ink/70">Editions Ordered</span>
                  <p className="font-serif text-base text-espresso">
                    {selectedOrder.items}
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-line/40 text-xs">
                    <span className="text-muted">Total Paid ({selectedOrder.payment}):</span>
                    <span className="font-serif font-semibold text-espresso">
                      ₹{selectedOrder.amount.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="micro-label text-muted block mb-1">Destination</span>
                    <p className="text-ink font-medium">{selectedOrder.city}</p>
                  </div>
                  <div>
                    <span className="micro-label text-muted block mb-1">Fulfillment Status</span>
                    <p className="text-ink font-medium">{selectedOrder.status}</p>
                  </div>
                </div>

                <Separator />

                <div>
                  <label className="micro-label text-muted block mb-1.5">
                    Internal Atelier Packing Note
                  </label>
                  <Textarea
                    placeholder="Include signed provenance certificate and anti-tarnish velvet pouch..."
                    defaultValue="Provenance certificate #481 included. Packed in luxury signature box with wax seal."
                    rows={2}
                  />
                </div>
              </div>

              <DialogFooter className="justify-between">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedOrder(null)}
                >
                  Print Shipping Label
                </Button>
                <Button
                  variant="caramel"
                  size="sm"
                  onClick={() => {
                    setOrders(
                      orders.map((o) =>
                        o.id === selectedOrder.id ? { ...o, status: "Fulfilled" } : o
                      )
                    );
                    setSelectedOrder(null);
                  }}
                >
                  Mark as Dispatched
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  );
}
