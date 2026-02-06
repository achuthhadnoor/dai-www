#!/bin/bash

# Configuration
BASE_URL="http://localhost:3000"
TEST_EMAIL="test@example.com"
TEST_UUID="as-$(date +%s)"

echo "--- Testing License Flow ---"

# 1. Test AppSumo Redemption (POST) - Activate
echo "1. Testing AppSumo Activation..."
curl -s -X POST "$BASE_URL/api/license/appsumo" \
  -H "Content-Type: application/json" \
  -d "{\"action\": \"activate\", \"email\": \"$TEST_EMAIL\", \"plan_id\": \"tier_1\", \"uuid\": \"$TEST_UUID\"}"
echo -e "\n"

# 2. Test AppSumo Upgrade (POST) - Enhance
echo "2. Testing AppSumo Upgrade (Enhance)..."
curl -s -X POST "$BASE_URL/api/license/appsumo" \
  -H "Content-Type: application/json" \
  -d "{\"action\": \"enhance\", \"email\": \"$TEST_EMAIL\", \"plan_id\": \"tier_2\", \"uuid\": \"$TEST_UUID\"}"
echo -e "\n"

# 3. Test License Lookup
echo "3. Testing License Lookup..."
curl -s "$BASE_URL/api/license/lookup?email=$TEST_EMAIL"
echo -e "\n"

# 4. Test AppSumo Refund (POST) - Refund
echo "4. Testing AppSumo Refund..."
curl -s -X POST "$BASE_URL/api/license/appsumo" \
  -H "Content-Type: application/json" \
  -d "{\"action\": \"refund\", \"email\": \"$TEST_EMAIL\", \"uuid\": \"$TEST_UUID\"}"
echo -e "\n"

# 5. Verify Revocation in Lookup
echo "5. Verifying Revocation..."
curl -s "$BASE_URL/api/license/lookup?email=$TEST_EMAIL"
echo -e "\n"

echo "--- Testing Webhooks ---"
echo "Note: Webhooks require signature verification unless disabled for testing."
echo "For Stripe: stripe listen --forward-to localhost:3000/api/webhooks/stripe"
echo "--- Done ---"
