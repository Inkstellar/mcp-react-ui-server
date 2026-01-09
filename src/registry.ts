import { ComponentMetadata, ComponentRegistry } from './types.js';

export class Registry {
  private components: ComponentRegistry = {};

  constructor(initialData: ComponentMetadata[] = []) {
    initialData.forEach(comp => {
      this.components[comp.name] = comp;
    });
  }

  addComponent(component: ComponentMetadata) {
    this.components[component.name] = component;
  }

  getComponent(name: string): ComponentMetadata | undefined {
    return this.components[name];
  }

  search(query: string, category?: string): ComponentMetadata[] {
    const lowerQuery = query.toLowerCase();
    return (Object.values(this.components) as ComponentMetadata[]).filter(comp => {
      const matchesQuery = 
        comp.name.toLowerCase().includes(lowerQuery) ||
        comp.description.toLowerCase().includes(lowerQuery) ||
        comp.tags.some((tag: string) => tag.toLowerCase().includes(lowerQuery));
      
      const matchesCategory = category ? comp.category === category : true;
      
      return matchesQuery && matchesCategory;
    });
  }

  recommend(useCase: string): ComponentMetadata[] {
    const lowerUseCase = useCase.toLowerCase();
    // Simple keyword matching for recommendations
    return (Object.values(this.components) as ComponentMetadata[]).filter(comp => {
      return comp.tags.some((tag: string) => lowerUseCase.includes(tag.toLowerCase())) ||
             comp.description.toLowerCase().includes(lowerUseCase);
    }).slice(0, 3);
  }

  listAll(): string[] {
    return Object.keys(this.components);
  }

  getAll(): ComponentMetadata[] {
    return Object.values(this.components) as ComponentMetadata[];
  }
}
