import { DocumentClient } from "aws-sdk/clients/dynamodb";

export interface OrderEventDdb {
    pk: string;
    sk: string;
    ttl: number;
    email: string;
    createAt: number;
    requestId: string;
    eventType: string;
    info: {
        orderId: string;
        productCodes: string[];
        messageId: string;       
    }

}

export class OrderEventRepository {
    private ddbClient: DocumentClient
    private eventDdb: string

    constructor(ddbClient: DocumentClient, eventsddb: string) {
        this.ddbClient = ddbClient
        this.eventDdb = eventsddb
    }

    createOrderEvent(orderEvent: OrderEventDdb) {
        return this.ddbClient.put({
            TableName: this.eventDdb,
            Item: orderEvent
        }).promise()
    }


    
}