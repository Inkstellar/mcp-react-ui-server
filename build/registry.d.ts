import { ComponentMetadata } from './types.js';
export declare class Registry {
    private components;
    constructor(initialData?: ComponentMetadata[]);
    addComponent(component: ComponentMetadata): void;
    getComponent(name: string): ComponentMetadata | undefined;
    search(query: string, category?: string): ComponentMetadata[];
    recommend(useCase: string): ComponentMetadata[];
    listAll(): string[];
    getAll(): ComponentMetadata[];
}
