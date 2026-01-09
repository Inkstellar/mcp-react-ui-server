export class Registry {
    components = {};
    constructor(initialData = []) {
        initialData.forEach(comp => {
            this.components[comp.name] = comp;
        });
    }
    addComponent(component) {
        this.components[component.name] = component;
    }
    getComponent(name) {
        return this.components[name];
    }
    search(query, category) {
        const lowerQuery = query.toLowerCase();
        return Object.values(this.components).filter(comp => {
            const matchesQuery = comp.name.toLowerCase().includes(lowerQuery) ||
                comp.description.toLowerCase().includes(lowerQuery) ||
                comp.tags.some((tag) => tag.toLowerCase().includes(lowerQuery));
            const matchesCategory = category ? comp.category === category : true;
            return matchesQuery && matchesCategory;
        });
    }
    recommend(useCase) {
        const lowerUseCase = useCase.toLowerCase();
        // Simple keyword matching for recommendations
        return Object.values(this.components).filter(comp => {
            return comp.tags.some((tag) => lowerUseCase.includes(tag.toLowerCase())) ||
                comp.description.toLowerCase().includes(lowerUseCase);
        }).slice(0, 3);
    }
    listAll() {
        return Object.keys(this.components);
    }
    getAll() {
        return Object.values(this.components);
    }
}
//# sourceMappingURL=registry.js.map