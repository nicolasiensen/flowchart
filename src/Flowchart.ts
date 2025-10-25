class FlowchartNode<Context> {
    public process: ((context: Context) => boolean) | undefined = undefined;
    public value: string | undefined = undefined;
    public onTrue: FlowchartNode<Context> | undefined = undefined;
    public onFalse: FlowchartNode<Context> | undefined = undefined;

    constructor(private context: Context) { }

    getResult(): string {
        if (this.process !== undefined && this.process(this.context)) {
            return this.onTrue!.getResult();
        } else if (this.process !== undefined && !this.process(this.context)) {
            return this.onFalse!.getResult();
        } else {
            if (this.value === undefined) {
                throw new Error("Leaf node with undefined value.");
            }
            return this.value;
        }
    }
}

class Flowchart<Context> {
    private nodes: Record<string, FlowchartNode<Context>> = {}

    constructor(private context: Context) { }

    addNode(id: string): void {
        this.nodes[id] = new FlowchartNode<Context>(this.context)
    }

    getNode(id: string): FlowchartNode<Context> | undefined {
        return this.nodes[id]
    }

    getResult(startNodeId: string): string {
        const startNode = this.getNode(startNodeId)

        if (!startNode) {
            throw new Error(`Start node with id "${startNodeId}" not found.`)
        }

        return startNode.getResult()
    }
}

export = Flowchart;
