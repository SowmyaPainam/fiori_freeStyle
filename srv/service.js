const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {

  const { poheader } = this.entities;

  /**
   * BEFORE CREATE validation
   */
  this.before('CREATE', poheader, async (req) => {

    const {
      po_number,
      po_vm_id,
      po_doc_date,
      po_delivery_date,
      po_status,
      po_remarks
    } = req.data;

    // 1️⃣ PO Number validation
    if (!po_number || po_number <= 0) {
      req.reject(400, 'PO Number must be greater than 0');
    }

    // 2️⃣ Vendor mandatory check
    if (!po_vm_id) {
      req.reject(400, 'Vendor ID is mandatory');
    }

    // 3️⃣ Date validation
    if (po_doc_date && po_delivery_date) {
      if (new Date(po_delivery_date) < new Date(po_doc_date)) {
        req.reject(400, 'Delivery date cannot be earlier than document date');
      }
    }

    // 4️⃣ Rejected status must have remarks
    if (po_status === 'rejected' && !po_remarks) {
      req.reject(400, 'Remarks are mandatory when PO is rejected');
    }
  });

  /**
   * BEFORE UPDATE validation
   */
  this.before('UPDATE', poheader, async (req) => {

    const { po_status, po_remarks } = req.data;

    // Read existing PO status from DB
    const existingPO = await SELECT.one
      .from(poheader)
      .where({ po_id: req.data.po_id });

    if (!existingPO) return;

    // 5️⃣ Status transition validation
    if (existingPO.po_status === 'approved' && po_status === 'draft') {
      req.reject(400, 'Approved PO cannot be moved back to Draft');
    }

    // 6️⃣ Rejected PO must have remarks
    if (po_status === 'rejected' && !po_remarks) {
      req.reject(400, 'Remarks are mandatory when PO is rejected');
    }
  });

});
