 import { Card, CardContent, CardAction,CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="bg-amber-200 text-stone-800 p-4">
        <Card>
      <CardHeader> 
          <CardTitle>
              <p className="border-b 1"> Bem vindo ao Mercado FG, lugar de comprar barato!</p> 
          </CardTitle>
      </CardHeader>
        </Card>
    </div>
  );
}
