import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  // -------------------- ROLES --------------------
  const roles = await prisma.role.createMany({
    data: [
      { name: 'MANAGER', label: 'Gerente' },
      { name: 'CASHIER', label: 'Caixa' },
      { name: 'STOCKER', label: 'Estoquista' },
      { name: 'ADMIN', label: 'Administrador' },
      { name: 'OTHER', label: 'Outro' }
    ]
  });

  // -------------------- CATEGORIES --------------------
  const categories = await prisma.category.createMany({
    data: [
      { name: 'Doces', description: 'Doces e sobremesas' },
      { name: 'Bebidas', description: 'Bebidas em geral' },
      { name: 'Salgados', description: 'Salgados variados' }
    ]
  });

  // -------------------- SUPPLIERS --------------------
  const suppliers = await prisma.supplier.createMany({
    data: [
      { name: 'Fornecedor A', email: 'contato@fornecedora.com', phone: '11999999999' },
      { name: 'Fornecedor B', email: 'contato@fornecedorb.com', phone: '11988888888' }
    ]
  });

  // -------------------- PRODUCTS --------------------
  const products = await prisma.product.createMany({
    data: [
      {
        name: 'Palha Italiana',
        description: 'Doce de chocolate com biscoito',
        price: 15.5,
        cost: 8.0,
        categoryId: 1,
         imageUrl: 'data:image/jpeg;base64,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'
      },
      {
        name: 'Brownie Recheado',
        description: 'Brownie com recheio cremoso',
        price: 12.0,
        cost: 6.5,
        categoryId: 1,
        imageUrl: 'http://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAGsBmMxVcu4EXr2k0uYjauMrxSq15lx39ow&s'
      },
      {
        name: 'Refrigerante',
        description: 'Bebida gaseificada',
        price: 5.0,
        cost: 2.0,
        categoryId: 2,
         imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIt3xDRhazGHXxjPxYejF0dNcFBXwUMgPgQA&s'
      }
    ]
  });

  // -------------------- PRODUCT SUPPLIERS --------------------
  const productSuppliers = await prisma.productSupplier.createMany({
    data: [
      { productId: 1, supplierId: 1, costPrice: 7.5, leadTimeDays: 3 },
      { productId: 2, supplierId: 1, costPrice: 6.0, leadTimeDays: 2 },
      { productId: 3, supplierId: 2, costPrice: 1.8, leadTimeDays: 1 }
    ]
  });

  // -------------------- EMPLOYEES --------------------
  const employees = await prisma.employee.createMany({
    data: [
      {
        firstName: 'Talys',
        lastName: 'Gustavo',
        email: 'talys@example.com',
        roleId: 1,
        phone: '11977777777'
      },
      {
        firstName: 'João',
        lastName: 'Silva',
        email: 'joao@example.com',
        roleId: 2,
        phone: '11966666666'
      }
    ]
  });



  // -------------------- CUSTOMERS --------------------
  const customers = await prisma.customer.createMany({
    data: [
      { name: 'Cliente A', email: 'clientea@example.com', phone: '11955555555' },
      { name: 'Cliente B', email: 'clienteb@example.com', phone: '11944444444' }
    ]
  });

  // -------------------- INVENTORY --------------------
  const inventories = await prisma.inventory.createMany({
    data: [
      { productId: 1, quantity: 50, minStock: 5, location: 'Prateleira 1' },
      { productId: 2, quantity: 30, minStock: 5, location: 'Prateleira 2' },
      { productId: 3, quantity: 100, minStock: 10, location: 'Prateleira 3' }
    ]
  });

  // -------------------- PURCHASES --------------------
  const purchases = await prisma.purchase.createMany({
    data: [
      { supplierId: 1, invoiceNo: 'FAT-001', total: 50, createdById: 1 },
      { supplierId: 2, invoiceNo: 'FAT-002', total: 30, createdById: 1 }
    ]
  });

  // -------------------- PURCHASE ITEMS --------------------
  const purchaseItems = await prisma.purchaseItem.createMany({
    data: [
      { purchaseId: 1, productId: 1, quantity: 10, unitCost: 7.5, subtotal: 75 },
      { purchaseId: 1, productId: 2, quantity: 5, unitCost: 6.0, subtotal: 30 },
      { purchaseId: 2, productId: 3, quantity: 20, unitCost: 1.8, subtotal: 36 }
    ]
  });

  // -------------------- SALES --------------------
  const sales = await prisma.sale.createMany({
    data: [
      { code: 'SALE-001', customerId: 1, employeeId: 2, total: 50 },
      { code: 'SALE-002', customerId: 2, employeeId: 2, total: 30 }
    ]
  });

  // -------------------- SALE ITEMS --------------------
  const saleItems = await prisma.saleItem.createMany({
    data: [
      { saleId: 1, productId: 1, quantity: 2, unitPrice: 15.5, subtotal: 31 },
      { saleId: 1, productId: 2, quantity: 1, unitPrice: 12.0, subtotal: 12 },
      { saleId: 2, productId: 3, quantity: 4, unitPrice: 5.0, subtotal: 20 }
    ]
  });

  // -------------------- PAYMENTS --------------------
  const payments = await prisma.payment.createMany({
    data: [
      { saleId: 1, method: 'CASH', amount: 43 },
      { saleId: 2, method: 'PIX', amount: 20 }
    ]
  });

  console.log('✅ Seeds criados com sucesso!');
}



main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

  