/*! SearchBuilder Bootstrap 6 styling 2.1.1 for DataTables
 * Copyright (c) SpryMedia Ltd - datatables.net/license
 */

import DataTable from 'datatables.net-bs';
import SearchBuilder from 'datatables.net-searchbuilder';

Object.assign(DataTable.SearchBuilder.classes, {
    clearAll: 'theme-secondary btn-outline dtsb-clearAll'
});
Object.assign(DataTable.Group.classes, {
    add: 'theme-secondary btn-outline dtsb-add',
    clearGroup: 'theme-secondary btn-outline dtsb-clearGroup',
    logic: 'theme-secondary btn-outline dtsb-logic',
    search: 'theme-secondary btn-outline dtsb-search'
});
Object.assign(DataTable.Criteria.classes, {
    condition: 'form-control dtsb-condition',
    data: 'dtsb-data form-control',
    delete: 'theme-secondary btn-outline dtsb-delete',
    input: 'form-control dtsb-input',
    left: 'theme-secondary btn-outline dtsb-left',
    right: 'theme-secondary btn-outline dtsb-right',
    select: 'form-control',
    value: 'dtsb-value'
});


export default DataTable;

