/**
 * @swagger
 * tags:
 *   - name: Event
 *     description: Event management for organizers
 *   - name: Show
 *     description: Show scheduling for events
 *   - name: Discovery
 *     description: Public endpoints for browsing events and shows
 * 
 * /events:
 *   post:
 *     summary: Create a new event
 *     tags: [Event]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *             properties:
 *               title:
 *                 type: string
 *                 example: Rock Concert 2026
 *               description:
 *                 type: string
 *                 example: The biggest rock concert of the year.
 *               language:
 *                 type: string
 *                 example: English
 *               genre:
 *                 type: string
 *                 example: Music
 *     responses:
 *       201:
 *         description: Event created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 * 
 * /shows:
 *   post:
 *     summary: Schedule a new show for an event
 *     tags: [Show]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - eventId
 *               - venueId
 *               - hallId
 *               - startTime
 *               - endTime
 *             properties:
 *               eventId:
 *                 type: string
 *                 format: uuid
 *               venueId:
 *                 type: string
 *                 format: uuid
 *               hallId:
 *                 type: string
 *                 format: uuid
 *               startTime:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-10-31T19:00:00Z"
 *               endTime:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-10-31T22:00:00Z"
 *     responses:
 *       201:
 *         description: Show created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 * 
 * /public/events:
 *   get:
 *     summary: Discover published events
 *     tags: [Discovery]
 *     security: []
 *     parameters:
 *       - $ref: '#/components/parameters/pageParam'
 *       - $ref: '#/components/parameters/limitParam'
 *       - $ref: '#/components/parameters/searchParam'
 *     responses:
 *       200:
 *         description: List of public events
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 */
