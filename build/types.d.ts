export interface ComponentProp {
    name: string;
    type: string;
    required: boolean;
    description: string;
    defaultValue?: string;
}
export interface ComponentExample {
    title: string;
    code: string;
    description?: string;
}
export interface ComponentMetadata {
    name: string;
    description: string;
    category: string;
    props: ComponentProp[];
    examples: ComponentExample[];
    tags: string[];
}
export interface ComponentRegistry {
    [name: string]: ComponentMetadata;
}
