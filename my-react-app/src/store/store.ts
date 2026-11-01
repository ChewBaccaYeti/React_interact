export interface Item {
    id: number;
    name: string;
    calories: number;
}

export const fruits: Item[] = [
    { id: 1, name: 'apple', calories: 85 },
    { id: 2, name: 'orange', calories: 65 },
    { id: 3, name: 'banana', calories: 105 },
    { id: 4, name: 'coconut', calories: 159 },
    { id: 5, name: 'pineapple', calories: 39 },
]
export const vegetables: Item[] = [
    { id: 6, name: 'potatoes', calories: 110 },
    { id: 7, name: 'tomatoes', calories: 15 },
    { id: 8, name: 'celery', calories: 25 },
    { id: 9, name: 'carrot', calories: 63 },
    { id: 10, name: 'broccoli', calories: 50 },
]