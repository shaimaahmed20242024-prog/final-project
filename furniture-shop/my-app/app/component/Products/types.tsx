export interface Product {
    id: number;
    title: string;
    brand: string;
    price: number;
    discountPercentage?: number;
    images?: string[];
    tags?:string[];
    description:string;
    rating:number
}