#!/usr/bin/env python3
"""
Database utilities for research caching and loan statistics.
Used by location-generator, state-compliance-researcher, and city-page-generator agents.

Usage:
    python db_utils.py check_city <city_id>
    python db_utils.py check_compliance <state_code> <service_niche>
    python db_utils.py save_city <json_file>
    python db_utils.py save_compliance <json_file>
    python db_utils.py get_city_from_uscities <city_name> <state_code>
    python db_utils.py get_loan_stats_state <state_name>
    python db_utils.py get_loan_stats_city <zip_code>
    python db_utils.py get_popular_vehicles <state_name>
"""

import json
import sys
import os
import psycopg2
from psycopg2.extras import Json, RealDictCursor

# Load config
CONFIG_PATH = os.path.join(os.path.dirname(__file__), 'config.json')
with open(CONFIG_PATH) as f:
    CONFIG = json.load(f)

def get_connection():
    """Get database connection."""
    return psycopg2.connect(
        host=CONFIG['host'],
        port=CONFIG['port'],
        database=CONFIG['database'],
        user=CONFIG['user'],
        password=CONFIG['password']
    )

def check_city_local_facts(city_id: str) -> dict | None:
    """
    Check if city local facts exist in database.
    Returns the cached data if found, None otherwise.
    """
    conn = get_connection()
    cur = conn.cursor(cursor_factory=RealDictCursor)

    cur.execute("""
        SELECT city_id, city_name, state_code, landmarks, highways,
               major_exits, neighboring_towns, area_code, county_name
        FROM city_local_facts
        WHERE city_id = %s
    """, (city_id,))

    row = cur.fetchone()
    cur.close()
    conn.close()

    if row:
        return {
            "id": row['city_id'],
            "name": row['city_name'],
            "stateCode": row['state_code'],
            "localAreaCode": row['area_code'],
            "countyName": row['county_name'],
            "localFacts": {
                "landmarks": row['landmarks'] or [],
                "highways": row['highways'] or [],
                "majorExits": row['major_exits'] or [],
                "neighboringTowns": row['neighboring_towns'] or []
            },
            "_fromCache": True
        }
    return None

def check_state_compliance(state_code: str, service_niche: str) -> dict | None:
    """
    Check if state compliance data exists in database.
    Returns the cached data if found, None otherwise.
    """
    conn = get_connection()
    cur = conn.cursor(cursor_factory=RealDictCursor)

    cur.execute("""
        SELECT state_code, state_name, service_niche, is_legal, loan_type_allowed,
               restrictions, notes, regulations, fees, licensing,
               consumer_protections, city_page_content, research_sources
        FROM state_compliance
        WHERE state_code = %s AND service_niche = %s
    """, (state_code, service_niche))

    row = cur.fetchone()
    cur.close()
    conn.close()

    if row:
        return {
            "stateCode": row['state_code'],
            "stateName": row['state_name'],
            "serviceNiche": row['service_niche'],
            "legalStatus": {
                "isLegal": row['is_legal'],
                "loanTypeAllowed": row['loan_type_allowed'],
                "restrictions": row['restrictions'],
                "notes": row['notes']
            },
            "regulations": row['regulations'] or {},
            "fees": row['fees'] or {},
            "licensing": row['licensing'] or {},
            "consumerProtections": row['consumer_protections'] or {},
            "cityPageContent": row['city_page_content'] or {},
            "researchSources": row['research_sources'] or [],
            "_fromCache": True
        }
    return None

def get_city_from_uscities(city_name: str, state_code: str) -> dict | None:
    """
    Get basic city info from the uscities master table.
    Returns city data with coordinates, population, county, etc.
    """
    conn = get_connection()
    cur = conn.cursor(cursor_factory=RealDictCursor)

    cur.execute("""
        SELECT city, state_id, state_name, county_name, lat, lng,
               population, density, timezone, zips
        FROM uscities
        WHERE LOWER(city) = LOWER(%s) AND state_id = %s
        ORDER BY population DESC
        LIMIT 1
    """, (city_name, state_code))

    row = cur.fetchone()
    cur.close()
    conn.close()

    if row:
        return {
            "name": row['city'],
            "stateCode": row['state_id'],
            "state": row['state_name'],
            "countyName": row['county_name'],
            "coordinates": {
                "latitude": float(row['lat']),
                "longitude": float(row['lng'])
            },
            "population": row['population'],
            "timezone": row['timezone'],
            "zips": row['zips']
        }
    return None

def save_city_local_facts(data: dict) -> bool:
    """
    Save city local facts to database.
    Uses upsert (insert or update on conflict).
    """
    conn = get_connection()
    cur = conn.cursor()

    local_facts = data.get('localFacts', {})

    cur.execute("""
        INSERT INTO city_local_facts (
            city_id, city_name, state_code, landmarks, highways,
            major_exits, neighboring_towns, area_code, county_name
        ) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
        ON CONFLICT (city_id) DO UPDATE SET
            landmarks = EXCLUDED.landmarks,
            highways = EXCLUDED.highways,
            major_exits = EXCLUDED.major_exits,
            neighboring_towns = EXCLUDED.neighboring_towns,
            area_code = EXCLUDED.area_code,
            county_name = EXCLUDED.county_name,
            updated_at = CURRENT_TIMESTAMP
    """, (
        data['id'],
        data['name'],
        data['stateCode'],
        Json(local_facts.get('landmarks', [])),
        Json(local_facts.get('highways', [])),
        Json(local_facts.get('majorExits', [])),
        Json(local_facts.get('neighboringTowns', [])),
        data.get('localAreaCode'),
        data.get('countyName')
    ))

    conn.commit()
    cur.close()
    conn.close()
    return True

def save_state_compliance(data: dict) -> bool:
    """
    Save state compliance data to database.
    Uses upsert (insert or update on conflict).
    """
    conn = get_connection()
    cur = conn.cursor()

    legal_status = data.get('legalStatus', {})

    cur.execute("""
        INSERT INTO state_compliance (
            state_code, state_name, service_niche, is_legal, loan_type_allowed,
            restrictions, notes, regulations, fees, licensing,
            consumer_protections, city_page_content, research_sources
        ) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
        ON CONFLICT (state_code, service_niche) DO UPDATE SET
            is_legal = EXCLUDED.is_legal,
            loan_type_allowed = EXCLUDED.loan_type_allowed,
            restrictions = EXCLUDED.restrictions,
            notes = EXCLUDED.notes,
            regulations = EXCLUDED.regulations,
            fees = EXCLUDED.fees,
            licensing = EXCLUDED.licensing,
            consumer_protections = EXCLUDED.consumer_protections,
            city_page_content = EXCLUDED.city_page_content,
            research_sources = EXCLUDED.research_sources,
            updated_at = CURRENT_TIMESTAMP
    """, (
        data['stateCode'],
        data['stateName'],
        data['serviceNiche'],
        legal_status.get('isLegal', True),
        legal_status.get('loanTypeAllowed'),
        legal_status.get('restrictions'),
        legal_status.get('notes'),
        Json(data.get('regulations', {})),
        Json(data.get('fees', {})),
        Json(data.get('licensing', {})),
        Json(data.get('consumerProtections', {})),
        Json(data.get('cityPageContent', {})),
        Json(data.get('researchSources', []))
    ))

    conn.commit()
    cur.close()
    conn.close()
    return True

def get_loan_stats_state(state_name: str) -> dict | None:
    """
    Get loan statistics for a state from the title_loans table.
    Returns aggregated stats: avg loan amount, avg vehicle value, total loans, etc.
    """
    conn = get_connection()
    cur = conn.cursor(cursor_factory=RealDictCursor)

    cur.execute("""
        SELECT
            state_name,
            COUNT(*) as total_loans,
            ROUND(AVG(net_amount_financed)::numeric, 2) as avg_loan_amount,
            ROUND(MIN(net_amount_financed)::numeric, 2) as min_loan_amount,
            ROUND(MAX(net_amount_financed)::numeric, 2) as max_loan_amount,
            ROUND(AVG(vehicle_value)::numeric, 2) as avg_vehicle_value,
            ROUND(AVG(mileage)::numeric, 0) as avg_mileage,
            ROUND(AVG(vehicle_year)::numeric, 0) as avg_vehicle_year
        FROM title_loans
        WHERE LOWER(state_name) = LOWER(%s)
        GROUP BY state_name
    """, (state_name,))

    row = cur.fetchone()
    cur.close()
    conn.close()

    if row:
        return {
            "stateName": row['state_name'],
            "totalLoans": int(row['total_loans']),
            "avgLoanAmount": float(row['avg_loan_amount']) if row['avg_loan_amount'] else 0,
            "minLoanAmount": float(row['min_loan_amount']) if row['min_loan_amount'] else 0,
            "maxLoanAmount": float(row['max_loan_amount']) if row['max_loan_amount'] else 0,
            "avgVehicleValue": float(row['avg_vehicle_value']) if row['avg_vehicle_value'] else 0,
            "avgMileage": int(row['avg_mileage']) if row['avg_mileage'] else 0,
            "avgVehicleYear": int(row['avg_vehicle_year']) if row['avg_vehicle_year'] else 0,
            "_fromDatabase": True
        }
    return None


def get_loan_stats_city(zip_code: str) -> dict | None:
    """
    Get loan statistics for a specific zip code from the title_loans table.
    """
    conn = get_connection()
    cur = conn.cursor(cursor_factory=RealDictCursor)

    cur.execute("""
        SELECT
            zip_code,
            state_name,
            COUNT(*) as total_loans,
            ROUND(AVG(net_amount_financed)::numeric, 2) as avg_loan_amount,
            ROUND(AVG(vehicle_value)::numeric, 2) as avg_vehicle_value,
            ROUND(AVG(mileage)::numeric, 0) as avg_mileage
        FROM title_loans
        WHERE zip_code = %s
        GROUP BY zip_code, state_name
    """, (zip_code,))

    row = cur.fetchone()
    cur.close()
    conn.close()

    if row:
        return {
            "zipCode": row['zip_code'],
            "stateName": row['state_name'],
            "totalLoans": int(row['total_loans']),
            "avgLoanAmount": float(row['avg_loan_amount']) if row['avg_loan_amount'] else 0,
            "avgVehicleValue": float(row['avg_vehicle_value']) if row['avg_vehicle_value'] else 0,
            "avgMileage": int(row['avg_mileage']) if row['avg_mileage'] else 0,
            "_fromDatabase": True
        }
    return None


def get_popular_vehicles(state_name: str, limit: int = 10) -> list:
    """
    Get most popular vehicle makes/models for title loans in a state.
    """
    conn = get_connection()
    cur = conn.cursor(cursor_factory=RealDictCursor)

    cur.execute("""
        SELECT
            vehicle_make,
            vehicle_model,
            COUNT(*) as loan_count,
            ROUND(AVG(net_amount_financed)::numeric, 2) as avg_loan_amount,
            ROUND(AVG(vehicle_value)::numeric, 2) as avg_vehicle_value
        FROM title_loans
        WHERE LOWER(state_name) = LOWER(%s)
            AND vehicle_make IS NOT NULL
            AND vehicle_model IS NOT NULL
        GROUP BY vehicle_make, vehicle_model
        ORDER BY loan_count DESC
        LIMIT %s
    """, (state_name, limit))

    rows = cur.fetchall()
    cur.close()
    conn.close()

    return [
        {
            "make": row['vehicle_make'],
            "model": row['vehicle_model'],
            "loanCount": int(row['loan_count']),
            "avgLoanAmount": float(row['avg_loan_amount']) if row['avg_loan_amount'] else 0,
            "avgVehicleValue": float(row['avg_vehicle_value']) if row['avg_vehicle_value'] else 0
        }
        for row in rows
    ]


def get_loan_stats_by_zips(zip_codes: list) -> dict | None:
    """
    Get aggregated loan statistics for multiple zip codes (for a city area).
    """
    if not zip_codes:
        return None

    conn = get_connection()
    cur = conn.cursor(cursor_factory=RealDictCursor)

    cur.execute("""
        SELECT
            COUNT(*) as total_loans,
            ROUND(AVG(net_amount_financed)::numeric, 2) as avg_loan_amount,
            ROUND(MIN(net_amount_financed)::numeric, 2) as min_loan_amount,
            ROUND(MAX(net_amount_financed)::numeric, 2) as max_loan_amount,
            ROUND(AVG(vehicle_value)::numeric, 2) as avg_vehicle_value,
            ROUND(AVG(mileage)::numeric, 0) as avg_mileage
        FROM title_loans
        WHERE zip_code = ANY(%s)
    """, (zip_codes,))

    row = cur.fetchone()
    cur.close()
    conn.close()

    if row and row['total_loans'] > 0:
        return {
            "zipCodes": zip_codes,
            "totalLoans": int(row['total_loans']),
            "avgLoanAmount": float(row['avg_loan_amount']) if row['avg_loan_amount'] else 0,
            "minLoanAmount": float(row['min_loan_amount']) if row['min_loan_amount'] else 0,
            "maxLoanAmount": float(row['max_loan_amount']) if row['max_loan_amount'] else 0,
            "avgVehicleValue": float(row['avg_vehicle_value']) if row['avg_vehicle_value'] else 0,
            "avgMileage": int(row['avg_mileage']) if row['avg_mileage'] else 0,
            "_fromDatabase": True
        }
    return None


def main():
    if len(sys.argv) < 2:
        print("Usage: python db_utils.py <command> [args]")
        print("Commands: check_city, check_compliance, save_city, save_compliance, get_city_from_uscities, get_loan_stats_state, get_loan_stats_city, get_popular_vehicles")
        sys.exit(1)

    command = sys.argv[1]

    if command == "check_city" and len(sys.argv) >= 3:
        city_id = sys.argv[2]
        result = check_city_local_facts(city_id)
        print(json.dumps(result, indent=2) if result else "null")

    elif command == "check_compliance" and len(sys.argv) >= 4:
        state_code = sys.argv[2]
        service_niche = sys.argv[3]
        result = check_state_compliance(state_code, service_niche)
        print(json.dumps(result, indent=2) if result else "null")

    elif command == "get_city_from_uscities" and len(sys.argv) >= 4:
        city_name = sys.argv[2]
        state_code = sys.argv[3]
        result = get_city_from_uscities(city_name, state_code)
        print(json.dumps(result, indent=2) if result else "null")

    elif command == "save_city" and len(sys.argv) >= 3:
        with open(sys.argv[2]) as f:
            data = json.load(f)
        save_city_local_facts(data)
        print(f"Saved city: {data['id']}")

    elif command == "save_compliance" and len(sys.argv) >= 3:
        with open(sys.argv[2]) as f:
            data = json.load(f)
        save_state_compliance(data)
        print(f"Saved compliance: {data['stateCode']}")

    elif command == "get_loan_stats_state" and len(sys.argv) >= 3:
        state_name = sys.argv[2]
        result = get_loan_stats_state(state_name)
        print(json.dumps(result, indent=2) if result else "null")

    elif command == "get_loan_stats_city" and len(sys.argv) >= 3:
        zip_code = sys.argv[2]
        result = get_loan_stats_city(zip_code)
        print(json.dumps(result, indent=2) if result else "null")

    elif command == "get_popular_vehicles" and len(sys.argv) >= 3:
        state_name = sys.argv[2]
        limit = int(sys.argv[3]) if len(sys.argv) >= 4 else 10
        result = get_popular_vehicles(state_name, limit)
        print(json.dumps(result, indent=2))

    elif command == "get_loan_stats_by_zips" and len(sys.argv) >= 3:
        zip_codes = sys.argv[2].split(",")
        result = get_loan_stats_by_zips(zip_codes)
        print(json.dumps(result, indent=2) if result else "null")

    else:
        print(f"Unknown command or missing arguments: {command}")
        sys.exit(1)

if __name__ == "__main__":
    main()
