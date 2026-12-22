export const getRiskLevel=(signals=[])=>signals.length>=3?'High':signals.length?'Medium':'Low';
