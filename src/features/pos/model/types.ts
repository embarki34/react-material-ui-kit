export interface MenuItem {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
}

export interface CartItem extends MenuItem {
  qty: number;
}
