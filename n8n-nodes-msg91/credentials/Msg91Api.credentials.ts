import { ICredentialType, INodeProperties } from 'n8n-workflow';

export class Msg91Api implements ICredentialType {
  name = 'msg91Api';
  displayName = 'MSG91 API';
  documentationUrl = 'https://docs.msg91.com/';
  properties: INodeProperties[] = [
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
