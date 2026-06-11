"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Msg91 = void 0;
const n8n_workflow_1 = require("n8n-workflow");
class Msg91 {
    constructor() {
        this.description = {
            displayName: 'MSG91',
            name: 'msg91Extended',
            icon: 'file:msg91.svg',
            group: ['transform'],
            version: 1,
            subtitle: '={{$parameter["resource"] + ": " + $parameter["operation"]}}',
            description: 'Send SMS and OTP via MSG91 (India) — supports Send, Verify, Resend OTP',
            defaults: {
                name: 'MSG91',
            },
            inputs: ['main'],
            outputs: ['main'],
            credentials: [
                {
                    name: 'msg91Api',
                    required: true,
                },
            ],
            properties: [
                // ─── Resource ───────────────────────────────────────────────────────────
                {
                    displayName: 'Resource',
                    name: 'resource',
                    type: 'options',
                    noDataExpression: true,
                    options: [
                        { name: 'SMS', value: 'sms' },
                        { name: 'OTP', value: 'otp' },
                    ],
                    default: 'sms',
                    description: 'Select the MSG91 service to use',
                },
                // ─── SMS: Operation ─────────────────────────────────────────────────────
                {
                    displayName: 'Operation',
                    name: 'operation',
                    type: 'options',
                    noDataExpression: true,
                    displayOptions: {
                        show: { resource: ['sms'] },
                    },
                    options: [
                        {
                            name: 'Send SMS',
                            value: 'send',
                            description: 'Send a transactional or promotional SMS',
                            action: 'Send an SMS',
                        },
                    ],
                    default: 'send',
                },
                // ─── OTP: Operation ─────────────────────────────────────────────────────
                {
                    displayName: 'Operation',
                    name: 'operation',
                    type: 'options',
                    noDataExpression: true,
                    displayOptions: {
                        show: { resource: ['otp'] },
                    },
                    options: [
                        {
                            name: 'Send OTP',
                            value: 'send',
                            description: 'Send an OTP to a mobile number',
                            action: 'Send an OTP',
                        },
                        {
                            name: 'Verify OTP',
                            value: 'verify',
                            description: 'Verify an OTP entered by the user',
                            action: 'Verify an OTP',
                        },
                        {
                            name: 'Resend OTP',
                            value: 'resend',
                            description: 'Resend the OTP via text or voice call',
                            action: 'Resend an OTP',
                        },
                    ],
                    default: 'send',
                },
                // ─── SMS: Send fields ────────────────────────────────────────────────────
                {
                    displayName: 'Mobile Number(s)',
                    name: 'mobiles',
                    type: 'string',
                    required: true,
                    displayOptions: {
                        show: { resource: ['sms'], operation: ['send'] },
                    },
                    default: '',
                    placeholder: '919999999999',
                    description: 'Mobile number(s) with country code. Separate multiple with commas.',
                },
                {
                    displayName: 'Message',
                    name: 'message',
                    type: 'string',
                    required: true,
                    typeOptions: { rows: 4 },
                    displayOptions: {
                        show: { resource: ['sms'], operation: ['send'] },
                    },
                    default: '',
                    description: 'The SMS message body',
                },
                {
                    displayName: 'Sender ID',
                    name: 'sender',
                    type: 'string',
                    required: true,
                    displayOptions: {
                        show: { resource: ['sms'], operation: ['send'] },
                    },
                    default: 'MSGIND',
                    description: 'Your 6-character DLT-registered Sender ID',
                },
                {
                    displayName: 'Route',
                    name: 'route',
                    type: 'options',
                    displayOptions: {
                        show: { resource: ['sms'], operation: ['send'] },
                    },
                    options: [
                        { name: 'Transactional (Route 4)', value: '4' },
                        { name: 'Promotional (Route 1)', value: '1' },
                    ],
                    default: '4',
                    description: 'SMS route type — use Transactional for OTP and alerts',
                },
                {
                    displayName: 'Country Code',
                    name: 'country',
                    type: 'string',
                    displayOptions: {
                        show: { resource: ['sms'], operation: ['send'] },
                    },
                    default: '91',
                    description: 'Numeric country code (91 for India, 0 for auto-detect international)',
                },
                // ─── OTP: Shared field (mobile) ──────────────────────────────────────────
                {
                    displayName: 'Mobile Number',
                    name: 'mobile',
                    type: 'string',
                    required: true,
                    displayOptions: {
                        show: { resource: ['otp'] },
                    },
                    default: '',
                    placeholder: '919999999999',
                    description: 'Mobile number with country code (e.g. 919999999999)',
                },
                // ─── OTP: Send fields ────────────────────────────────────────────────────
                {
                    displayName: 'Template ID',
                    name: 'template_id',
                    type: 'string',
                    displayOptions: {
                        show: { resource: ['otp'], operation: ['send'] },
                    },
                    default: '',
                    description: 'MSG91 OTP template ID. Leave empty to use your account default.',
                },
                {
                    displayName: 'Custom OTP (Optional)',
                    name: 'otp',
                    type: 'string',
                    displayOptions: {
                        show: { resource: ['otp'], operation: ['send'] },
                    },
                    default: '',
                    description: 'Provide a specific OTP value. Leave empty to let MSG91 generate one.',
                },
                {
                    displayName: 'OTP Expiry (Minutes)',
                    name: 'otp_expiry',
                    type: 'number',
                    displayOptions: {
                        show: { resource: ['otp'], operation: ['send'] },
                    },
                    default: 5,
                    description: 'How many minutes before the OTP expires',
                },
                // ─── OTP: Verify fields ──────────────────────────────────────────────────
                {
                    displayName: 'OTP to Verify',
                    name: 'otpValue',
                    type: 'string',
                    required: true,
                    displayOptions: {
                        show: { resource: ['otp'], operation: ['verify'] },
                    },
                    default: '',
                    description: 'The OTP entered by the user that needs to be verified',
                },
                // ─── OTP: Resend fields ──────────────────────────────────────────────────
                {
                    displayName: 'Retry Via',
                    name: 'retrytype',
                    type: 'options',
                    displayOptions: {
                        show: { resource: ['otp'], operation: ['resend'] },
                    },
                    options: [
                        { name: 'Text SMS', value: 'text' },
                        { name: 'Voice Call', value: 'voice' },
                    ],
                    default: 'text',
                    description: 'Channel to resend the OTP through',
                },
            ],
        };
    }
    async execute() {
        const items = this.getInputData();
        const returnData = [];
        const credentials = await this.getCredentials('msg91Api');
        const authKey = credentials.authKey;
        for (let i = 0; i < items.length; i++) {
            const resource = this.getNodeParameter('resource', i);
            const operation = this.getNodeParameter('operation', i);
            try {
                let responseData;
                // ── SMS: Send ──────────────────────────────────────────────────────────
                if (resource === 'sms' && operation === 'send') {
                    const mobilesRaw = this.getNodeParameter('mobiles', i);
                    const message = this.getNodeParameter('message', i);
                    const sender = this.getNodeParameter('sender', i);
                    const route = this.getNodeParameter('route', i);
                    const country = this.getNodeParameter('country', i);
                    const mobiles = mobilesRaw
                        .split(',')
                        .map((m) => m.trim())
                        .filter((m) => m.length > 0);
                    responseData = await this.helpers.httpRequest({
                        method: 'POST',
                        url: 'https://api.msg91.com/api/v2/sendsms',
                        headers: {
                            authkey: authKey,
                        },
                        body: {
                            sender,
                            route,
                            country,
                            sms: [{ message, to: mobiles }],
                        },
                        json: true,
                    });
                    // ── OTP: Send ──────────────────────────────────────────────────────────
                }
                else if (resource === 'otp' && operation === 'send') {
                    const mobile = this.getNodeParameter('mobile', i);
                    const template_id = this.getNodeParameter('template_id', i);
                    const otp = this.getNodeParameter('otp', i);
                    const otp_expiry = this.getNodeParameter('otp_expiry', i);
                    const qs = {
                        authkey: authKey,
                        mobile,
                        otp_expiry,
                    };
                    if (template_id)
                        qs.template_id = template_id;
                    if (otp)
                        qs.otp = otp;
                    responseData = await this.helpers.httpRequest({
                        method: 'POST',
                        url: 'https://api.msg91.com/api/v5/otp',
                        qs,
                        json: true,
                    });
                    // ── OTP: Verify ────────────────────────────────────────────────────────
                }
                else if (resource === 'otp' && operation === 'verify') {
                    const mobile = this.getNodeParameter('mobile', i);
                    const otpValue = this.getNodeParameter('otpValue', i);
                    responseData = await this.helpers.httpRequest({
                        method: 'GET',
                        url: 'https://api.msg91.com/api/v5/otp/verify',
                        qs: {
                            authkey: authKey,
                            mobile,
                            otp: otpValue,
                        },
                        json: true,
                    });
                    // ── OTP: Resend ────────────────────────────────────────────────────────
                }
                else if (resource === 'otp' && operation === 'resend') {
                    const mobile = this.getNodeParameter('mobile', i);
                    const retrytype = this.getNodeParameter('retrytype', i);
                    responseData = await this.helpers.httpRequest({
                        method: 'GET',
                        url: 'https://api.msg91.com/api/v5/otp/retry',
                        qs: {
                            authkey: authKey,
                            mobile,
                            retrytype,
                        },
                        json: true,
                    });
                }
                else {
                    throw new n8n_workflow_1.NodeOperationError(this.getNode(), `Unknown resource/operation: ${resource}/${operation}`);
                }
                returnData.push({
                    json: responseData,
                    pairedItem: { item: i },
                });
            }
            catch (error) {
                if (this.continueOnFail()) {
                    returnData.push({
                        json: {
                            error: error instanceof Error ? error.message : String(error),
                        },
                        pairedItem: { item: i },
                    });
                    continue;
                }
                if (error instanceof n8n_workflow_1.NodeApiError || error instanceof n8n_workflow_1.NodeOperationError) {
                    throw error;
                }
                throw new n8n_workflow_1.NodeApiError(this.getNode(), error);
            }
        }
        return [returnData];
    }
}
exports.Msg91 = Msg91;
//# sourceMappingURL=Msg91.node.js.map