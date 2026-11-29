import { expect, test } from "bun:test"
import { runRouteAttempt, verifyRoutes } from "../lib/router"

test("runRouteAttempt snaps off-grid input points and avoids routing through distinct terminals sharing an id", () => {
  const offGridAttempt = runRouteAttempt(
    [
      { id: 0, x: 2.04, y: 3.01 },
      { id: 1, x: 7.96, y: 6.03 },
    ],
    0,
    815,
  )

  expect(offGridAttempt.unrouted).toEqual([])
  const offGridVerification = verifyRoutes(offGridAttempt.routes)
  expect(offGridVerification.invalidAngles).toBe(0)
  expect(offGridVerification.valid).toBe(true)

  const duplicateIdAttempt = runRouteAttempt(
    [
      { id: 7, x: 0.4, y: 5 },
      { id: 7, x: 0.1, y: 5 },
    ],
    0,
    815,
  )

  expect(duplicateIdAttempt.routes).toHaveLength(2)
  const dupVerification = verifyRoutes(duplicateIdAttempt.routes)
  expect(dupVerification.intersections).toBe(0)
  expect(dupVerification.valid).toBe(true)
})
