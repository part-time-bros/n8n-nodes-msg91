"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Msg91Api = void 0;
class Msg91Api {
    constructor() {
        this.name = 'msg91Api';
        this.displayName = 'MSG91 API';
        this.documentationUrl = 'https://docs.msg91.com/';
        this.properties = [
            {
                displayName: 'Auth Key',
                name: 'authKey',
                type: 'string',
                typeOptions: {
                    password: true,
                },
                default: '',
                required: true,
                description: 'Your MSG91 Auth Key from the dashboard (Control Panel > API > Auth Key)',
            },
        ];
    }
}
exports.Msg91Api = Msg91Api;
//# sourceMappingURL=Msg91Api.credentials.js.map