/**
 * @swagger
 * tags:
 *   - name: Venue
 *     description: Venue management for admins
 *   - name: Hall
 *     description: Hall management for venues
 *   - name: Seat Category
 *     description: Define seat categories like VIP, Economy
 *   - name: Seat Layout
 *     description: Manage physical seats inside halls
 * 
 * /venues:
 *   get:
 *     summary: List all venues
 *     tags: [Venue]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/pageParam'
 *       - $ref: '#/components/parameters/limitParam'
 *     responses:
 *       200:
 *         description: Paginated venues
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 * 
 *   post:
 *     summary: Create a new venue (Admin only)
 *     tags: [Venue]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - address
 *               - city
 *               - state
 *               - zipCode
 *               - capacity
 *             properties:
 *               name:
 *                 type: string
 *                 example: Madison Square Garden
 *               address:
 *                 type: string
 *                 example: 4 Penn Plaza
 *               city:
 *                 type: string
 *                 example: New York
 *               state:
 *                 type: string
 *                 example: NY
 *               zipCode:
 *                 type: string
 *                 example: 10001
 *               capacity:
 *                 type: integer
 *                 example: 20000
 *     responses:
 *       201:
 *         description: Venue created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 *       400:
 *         description: Validation failed
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ValidationError'
 *       403:
 *         description: Forbidden (Admin only)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       409:
 *         description: Duplicate venue
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 * 
 * /halls:
 *   post:
 *     summary: Create a hall in a venue
 *     tags: [Hall]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - venueId
 *               - name
 *               - totalCapacity
 *             properties:
 *               venueId:
 *                 type: string
 *                 format: uuid
 *               name:
 *                 type: string
 *                 example: Main Arena
 *               totalCapacity:
 *                 type: integer
 *                 example: 5000
 *     responses:
 *       201:
 *         description: Hall created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 *       403:
 *         description: Forbidden
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 * 
 * /seat-categories:
 *   post:
 *     summary: Create a new seat category
 *     tags: [Seat Category]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: VIP
 *               description:
 *                 type: string
 *                 example: Very Important Person seating
 *               color:
 *                 type: string
 *                 example: "#FFD700"
 *     responses:
 *       201:
 *         description: Category created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 * 
 * /halls/{hallId}/seats:
 *   post:
 *     summary: Bulk create physical seats in a hall
 *     tags: [Seat Layout]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: hallId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - seats
 *             properties:
 *               seats:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     rowIdentifier:
 *                       type: string
 *                       example: A
 *                     seatNumber:
 *                       type: integer
 *                       example: 1
 *                     seatCategoryId:
 *                       type: string
 *                       format: uuid
 *     responses:
 *       201:
 *         description: Seats created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 */
