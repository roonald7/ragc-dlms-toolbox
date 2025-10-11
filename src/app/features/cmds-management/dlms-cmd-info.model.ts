import { type DlmsDataType } from './dlms-data-type.model';

export interface DlmsCmdInfo {
    classId: string;
    obis: string;
    attribute: string;
    dataType: DlmsDataType;
    description: string;
}