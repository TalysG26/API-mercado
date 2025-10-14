import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-amber-200 text-stone-800 p-4">
      <Card>
        <CardHeader>
          <Image src="/logo.png" alt="Logo" className="h-20 w-20" />
          <CardTitle>Bem-vindo ao Sistema de Gestão de Mercado</CardTitle>
          <CardDescription>
            Gerencie produtos, fornecedores, vendas e compras com facilidade.
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}
