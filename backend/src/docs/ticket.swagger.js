/**
 * @swagger
 * tags:
 *   - name: Ticket
 *     description: Customer ticket retrieval
 *   - name: Ticket Validation
 *     description: Scanner and Gate validation
 * 
 * /tickets/{bookingId}:
 *   get:
 *     summary: Get generated ticket and QR Code
 *     tags: [Ticket]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: bookingId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Ticket details with base64 QR Code
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 *       404:
 *         description: Ticket not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 * 
 * /tickets/validate:
 *   post:
 *     summary: Validate a ticket via QR Token
 *     tags: [Ticket Validation]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - qrToken
 *             properties:
 *               qrToken:
 *                 type: string
 *     responses:
 *       200:
 *         description: Ticket validated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 *       400:
 *         description: Ticket invalid or already used
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
